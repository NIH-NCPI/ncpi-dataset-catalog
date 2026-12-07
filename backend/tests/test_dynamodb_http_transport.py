"""DynamoDBSessionStore over botocore's real urllib3 transport.

moto intercepts boto3 before any HTTP is sent, so the moto tests never reach
urllib3. These tests point the store at a local fake DynamoDB endpoint that
answers with chunked responses, the path botocore reads with
``HTTPResponse.stream()``.
"""

from __future__ import annotations

import json
import threading
from collections.abc import Iterator
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from typing import Any

import pytest

from concept_search.models import ConversationMessage
from concept_search.session_store import DynamoDBSessionStore, SessionState

TABLE = "ncpi-sessions-test"
CHUNK_SIZE = 7


class _FakeDynamoDB(BaseHTTPRequestHandler):
    """Answers PutItem/GetItem/DeleteItem from an in-memory table, chunked."""

    items: dict[str, dict[str, Any]] = {}

    def do_POST(self) -> None:
        body = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
        operation = self.headers["X-Amz-Target"].split(".")[-1]
        key = body.get("Key", body.get("Item", {})).get("session_id", {}).get("S")
        if operation == "PutItem":
            self.items[key] = body["Item"]
            payload: dict[str, Any] = {}
        elif operation == "GetItem":
            payload = {"Item": self.items[key]} if key in self.items else {}
        elif operation == "DeleteItem":
            self.items.pop(key, None)
            payload = {}
        else:
            self.send_error(400, f"unexpected operation {operation}")
            return
        self._send_chunked(json.dumps(payload).encode())

    def _send_chunked(self, data: bytes) -> None:
        self.send_response(200)
        self.send_header("Content-Type", "application/x-amz-json-1.0")
        self.send_header("Transfer-Encoding", "chunked")
        self.end_headers()
        for start in range(0, len(data), CHUNK_SIZE):
            chunk = data[start : start + CHUNK_SIZE]
            self.wfile.write(f"{len(chunk):x}\r\n".encode() + chunk + b"\r\n")
        self.wfile.write(b"0\r\n\r\n")

    def log_message(self, format: str, *args: Any) -> None:  # noqa: A002
        pass


@pytest.fixture()
def endpoint_url(monkeypatch: pytest.MonkeyPatch) -> Iterator[str]:
    """Serve the fake DynamoDB on an ephemeral localhost port."""
    for key in ("AWS_ACCESS_KEY_ID", "AWS_SECRET_ACCESS_KEY"):
        monkeypatch.setenv(key, "testing")
    for key in ("AWS_PROFILE", "AWS_DEFAULT_PROFILE"):
        monkeypatch.delenv(key, raising=False)
    for key in ("HTTP_PROXY", "HTTPS_PROXY", "http_proxy", "https_proxy", "ALL_PROXY"):
        monkeypatch.delenv(key, raising=False)
    monkeypatch.setenv("NO_PROXY", "127.0.0.1")
    monkeypatch.setattr(_FakeDynamoDB, "items", {})
    with ThreadingHTTPServer(("127.0.0.1", 0), _FakeDynamoDB) as server:
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        yield f"http://127.0.0.1:{server.server_address[1]}"
        server.shutdown()
        thread.join()


def _store(endpoint_url: str) -> DynamoDBSessionStore:
    return DynamoDBSessionStore(
        table_name=TABLE, region_name="us-east-1", endpoint_url=endpoint_url
    )


@pytest.mark.asyncio()
async def test_round_trip_over_chunked_http(endpoint_url: str) -> None:
    """A saved state reads back intact from a chunked GetItem response."""
    store = _store(endpoint_url)
    state = SessionState(messages=[ConversationMessage(role="user", content="glucose " * 50)])
    await store.save("sess1", state)
    assert await store.get("sess1") == state


@pytest.mark.asyncio()
async def test_missing_and_deleted_over_chunked_http(endpoint_url: str) -> None:
    """An absent or deleted session reads back as None."""
    store = _store(endpoint_url)
    assert await store.get("nope") is None
    await store.save("sess1", SessionState())
    await store.delete("sess1")
    assert await store.get("sess1") is None
