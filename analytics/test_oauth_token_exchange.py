"""Tests the OAuth token exchange that `analytics.api.authenticate` ends in.

`InstalledAppFlow.run_local_server` calls `Flow.fetch_token`, which posts to
the token endpoint with `requests`; `requests` reads the reply through
urllib3's `HTTPResponse.stream`, decoding chunked, compressed bodies.

Run from this directory: `python -m unittest test_oauth_token_exchange`.
"""

import gzip
import json
import os
import threading
import unittest
import zlib
from collections.abc import Callable, Iterator
from concurrent.futures import Future
from contextlib import contextmanager
from dataclasses import dataclass
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from unittest import mock

from google_auth_oauthlib.flow import InstalledAppFlow

SCOPES = ["https://www.googleapis.com/auth/analytics.readonly"]
ACCESS_TOKEN = "test-access-token"
# Larger than the 10 KiB chunks `requests` asks urllib3's `stream()` for.
PADDING = "x" * 50_000
EXCHANGE_TIMEOUT_SECONDS = 10


@dataclass(frozen=True)
class TokenReply:
    """A token endpoint reply, sent with `Transfer-Encoding: chunked`."""

    content_encoding: str
    body: bytes


def token_json() -> bytes:
    return json.dumps(
        {
            "access_token": ACCESS_TOKEN,
            "expires_in": 3600,
            "padding": PADDING,
            "scope": " ".join(SCOPES),
            "token_type": "Bearer",
        }
    ).encode()


def handler_for(reply: TokenReply) -> type[BaseHTTPRequestHandler]:
    class TokenHandler(BaseHTTPRequestHandler):
        protocol_version = "HTTP/1.1"

        def do_POST(self) -> None:
            self.rfile.read(int(self.headers["Content-Length"]))
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Encoding", reply.content_encoding)
            self.send_header("Transfer-Encoding", "chunked")
            self.send_header("Connection", "close")
            self.end_headers()
            self.wfile.write(b"%x\r\n%s\r\n0\r\n\r\n" % (len(reply.body), reply.body))

        def log_message(self, format: str, *args: object) -> None:
            pass

    return TokenHandler


@contextmanager
def token_server(reply: TokenReply) -> Iterator[str]:
    with ThreadingHTTPServer(("127.0.0.1", 0), handler_for(reply)) as server:
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            yield f"http://127.0.0.1:{server.server_address[1]}/token"
        finally:
            server.shutdown()


def exchange_env() -> dict[str, str]:
    """The environment without proxy settings, allowing an http token URI."""
    env = {k: v for k, v in os.environ.items() if "proxy" not in k.lower()}
    env["OAUTHLIB_INSECURE_TRANSPORT"] = "1"
    return env


def exchange_code(token_uri: str) -> str:
    """Runs the flow's token exchange, as `run_local_server` does, and returns the access token."""
    client_config = {
        "installed": {
            "auth_uri": "https://accounts.google.com/o/oauth2/auth",
            "client_id": "test-client-id",
            "client_secret": "test-client-secret",
            "redirect_uris": ["http://localhost"],
            "token_uri": token_uri,
        }
    }
    flow = InstalledAppFlow.from_client_config(client_config, SCOPES)
    flow.redirect_uri = "http://localhost:8082/"
    with mock.patch.dict(os.environ, exchange_env(), clear=True):
        flow.fetch_token(code="test-code")
    return flow.credentials.token


def run_with_deadline(target: Callable[[], str]) -> str:
    """Runs `target` on a daemon thread and returns its result or raises its exception.

    Raises:
        TimeoutError: If `target` is still running at the deadline.
    """
    future: Future[str] = Future()

    def run() -> None:
        try:
            future.set_result(target())
        except Exception as error:
            future.set_exception(error)

    threading.Thread(target=run, daemon=True).start()
    return future.result(timeout=EXCHANGE_TIMEOUT_SECONDS)


class OAuthTokenExchangeTest(unittest.TestCase):
    def test_decodes_chunked_gzip_reply(self) -> None:
        reply = TokenReply("gzip", gzip.compress(token_json()))
        with token_server(reply) as token_uri:
            self.assertEqual(run_with_deadline(lambda: exchange_code(token_uri)), ACCESS_TOKEN)

    def test_decodes_chunked_deflate_reply(self) -> None:
        reply = TokenReply("deflate", zlib.compress(token_json()))
        with token_server(reply) as token_uri:
            self.assertEqual(run_with_deadline(lambda: exchange_code(token_uri)), ACCESS_TOKEN)

    def test_finishes_on_deflate_reply_with_trailing_bytes(self) -> None:
        """GHSA-gh4c-6fx4-qh6g: urllib3 2.6.2 to 2.7.0 loop forever on this reply."""
        reply = TokenReply("deflate", zlib.compress(token_json()) + b"trailing")
        with token_server(reply) as token_uri:
            self.assertEqual(run_with_deadline(lambda: exchange_code(token_uri)), ACCESS_TOKEN)


if __name__ == "__main__":
    unittest.main()
