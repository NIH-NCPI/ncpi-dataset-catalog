"""TLS trust store used by the backend's outbound HTTPS clients.

httpx (Anthropic via pydantic-ai, huggingface_hub model download, MeSH lookups
in ``build_focus_categories``) and botocore (``DynamoDBSessionStore``) both
verify against certifi's CA bundle by default.
"""

from __future__ import annotations

import ssl

import certifi
import httpx
import pytest
from botocore.httpsession import get_cert_path

# Root whose eMudhra intermediates have compromised keys (GHSA-6q48-6c7w-9gw2).
COMPROMISED_ROOT_CN = "emSign ECC Root CA - G3"
# huggingface.co and DynamoDB endpoints chain to this Amazon Trust Services root.
AMAZON_ROOT_CN = "Amazon Root CA 1"


def _common_names(ctx: ssl.SSLContext) -> set[str]:
    return {
        value
        for cert in ctx.get_ca_certs()
        for rdn in cert["subject"]
        for key, value in rdn
        if key == "commonName"
    }


@pytest.fixture
def httpx_default_context(monkeypatch: pytest.MonkeyPatch) -> ssl.SSLContext:
    """The context ``httpx.Client()`` / ``AsyncClient()`` build with default args."""
    monkeypatch.delenv("SSL_CERT_FILE", raising=False)
    monkeypatch.delenv("SSL_CERT_DIR", raising=False)
    return httpx.create_ssl_context()


def test_httpx_default_context_uses_certifi_bundle(
    httpx_default_context: ssl.SSLContext,
) -> None:
    assert httpx_default_context.verify_mode == ssl.CERT_REQUIRED
    assert httpx_default_context.check_hostname
    bundle = ssl.create_default_context(cafile=certifi.where())
    assert _common_names(httpx_default_context) == _common_names(bundle)


def test_botocore_uses_certifi_bundle() -> None:
    assert get_cert_path(True) == certifi.where()


def test_bundle_trusts_amazon_root(httpx_default_context: ssl.SSLContext) -> None:
    assert AMAZON_ROOT_CN in _common_names(httpx_default_context)


def test_bundle_excludes_compromised_emsign_root(
    httpx_default_context: ssl.SSLContext,
) -> None:
    assert COMPROMISED_ROOT_CN not in _common_names(httpx_default_context)
