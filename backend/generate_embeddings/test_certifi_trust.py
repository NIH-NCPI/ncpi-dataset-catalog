"""TLS trust used when generate_embeddings.py downloads the model.

``SentenceTransformer(...)`` fetches the model from huggingface.co through
huggingface_hub's ``httpx.Client``, which verifies TLS with an SSL context
built from certifi's CA bundle. These tests pin that context: it verifies
certificates, it trusts the root huggingface.co chains to, and it does not
trust the root named in GHSA-6q48-6c7w-9gw2.

Run from this directory: uv run python -m unittest test_certifi_trust
"""

from __future__ import annotations

import os
import ssl
import unittest
from unittest import mock

import certifi
import httpx

# huggingface.co and its xet CDN chain to Amazon Root CA 1.
HF_ROOT_CN = "Amazon Root CA 1"
# Root whose intermediates have compromised keys (GHSA-6q48-6c7w-9gw2).
COMPROMISED_ROOT_CN = "emSign ECC Root CA - G3"


def _common_names(ctx: ssl.SSLContext) -> set[str]:
    names: set[str] = set()
    for cert in ctx.get_ca_certs():
        for rdn in cert["subject"]:
            for key, value in rdn:
                if key == "commonName":
                    names.add(value)
    return names


def _hf_ssl_context() -> ssl.SSLContext:
    """The context httpx builds for huggingface_hub's default client."""
    env = {k: v for k, v in os.environ.items() if k not in ("SSL_CERT_FILE", "SSL_CERT_DIR")}
    with mock.patch.dict(os.environ, env, clear=True):
        return httpx.create_ssl_context()


class CertifiTrustTest(unittest.TestCase):
    def test_context_verifies_with_certifi_bundle(self) -> None:
        ctx = _hf_ssl_context()
        self.assertEqual(ctx.verify_mode, ssl.CERT_REQUIRED)
        self.assertTrue(ctx.check_hostname)
        bundle = ssl.create_default_context(cafile=certifi.where())
        self.assertEqual(_common_names(ctx), _common_names(bundle))
        self.assertGreater(len(ctx.get_ca_certs()), 100)

    def test_trusts_huggingface_root(self) -> None:
        self.assertIn(HF_ROOT_CN, _common_names(_hf_ssl_context()))

    def test_does_not_trust_compromised_emsign_root(self) -> None:
        self.assertNotIn(COMPROMISED_ROOT_CN, _common_names(_hf_ssl_context()))


if __name__ == "__main__":
    unittest.main()
