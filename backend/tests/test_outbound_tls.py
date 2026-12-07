"""Outbound HTTPS through httpx.AsyncClient, the path the Anthropic and MeSH calls take.

On asyncio, httpcore opens these connections with anyio (``connect_tcp`` and
``TLSStream.wrap``), so this runs that path against a local TLS server.
"""

from __future__ import annotations

import datetime
import ssl
from collections.abc import AsyncIterator
from contextlib import asynccontextmanager
from dataclasses import dataclass
from pathlib import Path

import anyio
import httpx
import pytest
from anyio.abc import ByteStream
from anyio.streams.tls import TLSListener
from cryptography import x509
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import ec
from cryptography.x509.oid import NameOID


@dataclass(frozen=True)
class _Pki:
    ca_pem: str
    cert_path: Path
    key_path: Path


def _name(common_name: str) -> x509.Name:
    return x509.Name([x509.NameAttribute(NameOID.COMMON_NAME, common_name)])


def _make_pki(directory: Path, hostname: str) -> _Pki:
    now = datetime.datetime.now(datetime.UTC)
    validity = (now - datetime.timedelta(minutes=5), now + datetime.timedelta(hours=1))
    ca_key = ec.generate_private_key(ec.SECP256R1())
    ca_ski = x509.SubjectKeyIdentifier.from_public_key(ca_key.public_key())
    ca_cert = (
        x509.CertificateBuilder()
        .subject_name(_name("test CA"))
        .issuer_name(_name("test CA"))
        .public_key(ca_key.public_key())
        .serial_number(x509.random_serial_number())
        .not_valid_before(validity[0])
        .not_valid_after(validity[1])
        .add_extension(x509.BasicConstraints(ca=True, path_length=None), critical=True)
        .add_extension(
            x509.KeyUsage(
                digital_signature=False,
                content_commitment=False,
                key_encipherment=False,
                data_encipherment=False,
                key_agreement=False,
                key_cert_sign=True,
                crl_sign=True,
                encipher_only=False,
                decipher_only=False,
            ),
            critical=True,
        )
        .add_extension(ca_ski, critical=False)
        .sign(ca_key, hashes.SHA256())
    )
    leaf_key = ec.generate_private_key(ec.SECP256R1())
    leaf_cert = (
        x509.CertificateBuilder()
        .subject_name(_name(hostname))
        .issuer_name(ca_cert.subject)
        .public_key(leaf_key.public_key())
        .serial_number(x509.random_serial_number())
        .not_valid_before(validity[0])
        .not_valid_after(validity[1])
        .add_extension(x509.SubjectAlternativeName([x509.DNSName(hostname)]), critical=False)
        .add_extension(
            x509.AuthorityKeyIdentifier.from_issuer_subject_key_identifier(ca_ski),
            critical=False,
        )
        .add_extension(
            x509.ExtendedKeyUsage([x509.oid.ExtendedKeyUsageOID.SERVER_AUTH]), critical=False
        )
        .sign(ca_key, hashes.SHA256())
    )
    cert_path = directory / "leaf.pem"
    key_path = directory / "leaf.key"
    cert_path.write_bytes(leaf_cert.public_bytes(serialization.Encoding.PEM))
    key_path.write_bytes(
        leaf_key.private_bytes(
            serialization.Encoding.PEM,
            serialization.PrivateFormat.PKCS8,
            serialization.NoEncryption(),
        )
    )
    ca_pem = ca_cert.public_bytes(serialization.Encoding.PEM).decode()
    return _Pki(ca_pem=ca_pem, cert_path=cert_path, key_path=key_path)


async def _answer_ok(stream: ByteStream) -> None:
    async with stream:
        request = b""
        while b"\r\n\r\n" not in request:
            request += await stream.receive()
        await stream.send(b"HTTP/1.1 200 OK\r\nContent-Length: 2\r\nConnection: close\r\n\r\nok")


@asynccontextmanager
async def _tls_server(tmp_path: Path) -> AsyncIterator[tuple[_Pki, int]]:
    """Serve HTTPS on 127.0.0.1 with a certificate for ``localhost``; yield (pki, port)."""
    pki = _make_pki(tmp_path, "localhost")
    server_ctx = ssl.create_default_context(ssl.Purpose.CLIENT_AUTH)
    server_ctx.load_cert_chain(pki.cert_path, pki.key_path)
    tcp_listener = await anyio.create_tcp_listener(local_host="127.0.0.1")
    port = tcp_listener.extra(anyio.abc.SocketAttribute.local_port)
    async with TLSListener(tcp_listener, server_ctx) as listener, anyio.create_task_group() as tg:
        tg.start_soon(listener.serve, _answer_ok)
        yield pki, port
        tg.cancel_scope.cancel()


def _client(pki: _Pki) -> httpx.AsyncClient:
    ctx = ssl.create_default_context(cadata=pki.ca_pem)
    return httpx.AsyncClient(verify=ctx, timeout=10.0, trust_env=False)


async def test_https_get_verifies_the_host_name(tmp_path: Path) -> None:
    with anyio.fail_after(30):
        async with _tls_server(tmp_path) as (pki, port), _client(pki) as client:
            resp = await client.get(f"https://localhost:{port}/")
    assert resp.status_code == 200
    assert resp.text == "ok"


async def test_https_get_rejects_a_host_name_the_certificate_does_not_name(
    tmp_path: Path,
) -> None:
    with anyio.fail_after(30):
        async with _tls_server(tmp_path) as (pki, port), _client(pki) as client:
            with pytest.raises(httpx.ConnectError, match="CERTIFICATE_VERIFY"):
                await client.get(f"https://127.0.0.1:{port}/")
