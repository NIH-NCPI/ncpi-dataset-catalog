"""Tests the OAuth login that `analytics.api.authenticate` runs, through oauthlib, without network or credentials.

`analytics.api.authenticate` (data-browser's analytics package, called from
`generate_static_site.authenticate`) builds an `InstalledAppFlow` from the
client secrets file with a set of scopes, then calls `run_local_server(port=...)`.
That path has oauthlib build the login URL with a PKCE challenge, check the
redirect's `state`, build the token request body and parse the token reply.
These tests run the same calls against a fake client secrets file, a fake
browser and a local token endpoint.

Run from this directory: `uv run python -m unittest test_oauth_local_server_flow`.
"""

import base64
import hashlib
import json
import os
import tempfile
import threading
import unittest
import urllib.request
from collections.abc import Iterator
from contextlib import contextmanager
from dataclasses import dataclass, field
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from unittest import mock
from urllib.parse import parse_qs, urlencode, urlsplit

from google_auth_oauthlib.flow import InstalledAppFlow
from oauthlib.oauth2.rfc6749.errors import MismatchingStateError

SCOPES = {"https://www.googleapis.com/auth/analytics.readonly"}
CLIENT_ID = "test-client-id"
AUTH_URI = "https://accounts.google.com/o/oauth2/auth"
ACCESS_TOKEN = "test-access-token"
REFRESH_TOKEN = "test-refresh-token"


@dataclass
class LoginRecord:
    """What the fake browser and the local token endpoint saw."""

    auth_urls: list[str] = field(default_factory=list)
    token_bodies: list[dict[str, str]] = field(default_factory=list)


@contextmanager
def token_server(record: LoginRecord) -> Iterator[str]:
    """Serves a token endpoint that records each form body and returns a token."""

    class TokenHandler(BaseHTTPRequestHandler):
        def do_POST(self) -> None:
            body = self.rfile.read(int(self.headers["Content-Length"])).decode()
            record.token_bodies.append({key: values[0] for key, values in parse_qs(body).items()})
            reply = json.dumps(
                {
                    "access_token": ACCESS_TOKEN,
                    "expires_in": 3600,
                    "refresh_token": REFRESH_TOKEN,
                    "scope": " ".join(sorted(SCOPES)),
                    "token_type": "Bearer",
                }
            ).encode()
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(reply)))
            self.end_headers()
            self.wfile.write(reply)

        def log_message(self, format: str, *args: object) -> None:
            pass

    with ThreadingHTTPServer(("127.0.0.1", 0), TokenHandler) as server:
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            yield f"http://127.0.0.1:{server.server_address[1]}/token"
        finally:
            server.shutdown()


@contextmanager
def client_secrets_file(token_uri: str) -> Iterator[str]:
    """Writes a fake installed-app client secrets file, as the GA4 OAuth client secret is shaped."""
    config = {
        "installed": {
            "auth_uri": AUTH_URI,
            "client_id": CLIENT_ID,
            "client_secret": "test-client-secret",
            "redirect_uris": ["http://localhost"],
            "token_uri": token_uri,
        }
    }
    with tempfile.TemporaryDirectory() as directory:
        path = os.path.join(directory, "client_secret.json")
        with open(path, "w") as file:
            json.dump(config, file)
        yield path


def fake_browser(record: LoginRecord, redirect_state: str | None) -> mock.Mock:
    """A browser that records the login URL and sends the redirect to the local server.

    It echoes the URL's `state`, or `redirect_state` when given.
    """

    def open_url(url: str, **kwargs: object) -> bool:
        record.auth_urls.append(url)
        params = parse_qs(urlsplit(url).query)
        state = redirect_state or params["state"][0]
        query = urlencode({"state": state, "code": "test-code", "scope": params["scope"][0]})
        redirect = f"{params['redirect_uri'][0]}?{query}"
        threading.Thread(target=lambda: urllib.request.urlopen(redirect).read(), daemon=True).start()
        return True

    browser = mock.Mock()
    browser.open.side_effect = open_url
    return browser


def login_env() -> dict[str, str]:
    """The environment without proxy settings, allowing the local http token endpoint."""
    env = {key: value for key, value in os.environ.items() if "proxy" not in key.lower()}
    env["OAUTHLIB_INSECURE_TRANSPORT"] = "1"
    return env


def run_login(record: LoginRecord, redirect_state: str | None = None):
    """Runs the calls `analytics.api.authenticate` makes, and returns the credentials."""
    with token_server(record) as token_uri, client_secrets_file(token_uri) as secrets_path:
        flow = InstalledAppFlow.from_client_secrets_file(secrets_path, scopes=SCOPES)
        with (
            mock.patch.dict(os.environ, login_env(), clear=True),
            mock.patch("webbrowser.get", return_value=fake_browser(record, redirect_state)),
        ):
            credentials = flow.run_local_server(port=0, timeout_seconds=10, authorization_prompt_message=None)
    return flow, credentials


def s256_challenge(verifier: str) -> str:
    return base64.urlsafe_b64encode(hashlib.sha256(verifier.encode()).digest()).decode().rstrip("=")


class OAuthLocalServerFlowTest(unittest.TestCase):
    def test_login_returns_credentials_from_token_reply(self) -> None:
        record = LoginRecord()
        _, credentials = run_login(record)

        self.assertEqual(credentials.token, ACCESS_TOKEN)
        self.assertEqual(credentials.refresh_token, REFRESH_TOKEN)
        self.assertEqual(credentials.client_id, CLIENT_ID)
        self.assertEqual(set(credentials.scopes), SCOPES)
        self.assertIsNotNone(credentials.expiry)

    def test_login_url_and_token_request_carry_client_scope_state_and_pkce(self) -> None:
        record = LoginRecord()
        flow, _ = run_login(record)

        self.assertEqual(len(record.auth_urls), 1)
        parts = urlsplit(record.auth_urls[0])
        params = {key: values[0] for key, values in parse_qs(parts.query).items()}
        self.assertEqual(f"{parts.scheme}://{parts.netloc}{parts.path}", AUTH_URI)
        self.assertEqual(params["response_type"], "code")
        self.assertEqual(params["client_id"], CLIENT_ID)
        self.assertEqual(params["scope"], " ".join(sorted(SCOPES)))
        self.assertEqual(params["access_type"], "offline")
        self.assertEqual(params["code_challenge_method"], "S256")
        self.assertEqual(params["code_challenge"], s256_challenge(flow.code_verifier))

        self.assertEqual(len(record.token_bodies), 1)
        body = record.token_bodies[0]
        self.assertEqual(body["grant_type"], "authorization_code")
        self.assertEqual(body["code"], "test-code")
        self.assertEqual(body["redirect_uri"], params["redirect_uri"])
        self.assertEqual(body["code_verifier"], flow.code_verifier)

    def test_redirect_with_wrong_state_is_rejected_before_token_request(self) -> None:
        record = LoginRecord()
        with self.assertRaises(MismatchingStateError):
            run_login(record, redirect_state="forged-state")

        self.assertEqual(record.token_bodies, [])


if __name__ == "__main__":
    unittest.main()
