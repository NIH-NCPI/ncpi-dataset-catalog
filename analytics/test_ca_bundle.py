"""Checks the CA bundle that the analytics script's HTTPS clients trust.

`generate_static_site.py` reaches Google through the `analytics` package:
`google_auth_oauthlib` (OAuth token exchange, via `requests`) and
`googleapiclient` (GA4 Data API, via `httplib2`). Both verify TLS against
certifi's bundle, which `uv.lock` pins.

Run from this directory: `uv run python -m unittest test_ca_bundle`.
"""

import unittest

import certifi
import httplib2.certs
import requests.certs

# Root removed for GHSA-6q48-6c7w-9gw2 (compromised eMudhra intermediates).
COMPROMISED_ROOT = "emSign ECC Root CA - G3"

# Roots that Google's API and OAuth endpoints chain to.
GOOGLE_ROOTS = ("GTS Root R1", "GTS Root R4")


def read_bundle() -> str:
    with open(certifi.where(), encoding="ascii") as bundle:
        return bundle.read()


class CaBundleTest(unittest.TestCase):
    def test_https_clients_use_certifi_bundle(self):
        self.assertEqual(requests.certs.where(), certifi.where())
        self.assertEqual(httplib2.certs.where(), certifi.where())

    def test_bundle_excludes_compromised_emsign_root(self):
        self.assertFalse(
            COMPROMISED_ROOT in read_bundle(),
            f"{COMPROMISED_ROOT!r} is in {certifi.where()}",
        )

    def test_bundle_keeps_google_roots(self):
        bundle = read_bundle()
        for root in GOOGLE_ROOTS:
            with self.subTest(root=root):
                self.assertIn(root, bundle)


if __name__ == "__main__":
    unittest.main()
