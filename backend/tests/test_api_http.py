"""HTTP-layer tests for the API app: CORS, lifespan, errors and body parsing."""

from __future__ import annotations

import asyncio
from collections.abc import Iterator
from unittest.mock import AsyncMock, MagicMock, patch

import pytest
from fastapi.testclient import TestClient

from concept_search import api as api_module
from concept_search.api import app
from concept_search.session_store import InMemorySessionStore

ALLOWED_ORIGIN = "https://ncpi-data.org"
OTHER_ORIGIN = "https://example.com"


@pytest.fixture
def index() -> Iterator[MagicMock]:
    with patch("concept_search.api.get_index") as get_index:
        get_index.return_value.stats = {"studies": 3}
        get_index.return_value.query_studies.return_value = []
        yield get_index


@pytest.fixture
def client(index: MagicMock) -> Iterator[TestClient]:
    with patch("concept_search.api.get_session_store", return_value=InMemorySessionStore()):
        yield TestClient(app, raise_server_exceptions=False)


def _preflight(client: TestClient, origin: str, method: str = "POST"):
    return client.options(
        "/search",
        headers={
            "Access-Control-Request-Headers": "content-type",
            "Access-Control-Request-Method": method,
            "Origin": origin,
        },
    )


def test_preflight_allows_the_site_to_post_json(client: TestClient) -> None:
    resp = _preflight(client, ALLOWED_ORIGIN)

    assert resp.status_code == 200
    assert resp.headers["access-control-allow-origin"] == ALLOWED_ORIGIN
    assert "POST" in resp.headers["access-control-allow-methods"]
    assert "content-type" in resp.headers["access-control-allow-headers"].lower()


def test_preflight_rejects_an_unknown_origin(client: TestClient) -> None:
    resp = _preflight(client, OTHER_ORIGIN)

    assert resp.status_code == 400
    assert "access-control-allow-origin" not in resp.headers


def test_preflight_rejects_a_method_the_api_does_not_allow(client: TestClient) -> None:
    assert _preflight(client, ALLOWED_ORIGIN, method="DELETE").status_code == 400


def test_response_carries_the_cors_header_only_for_an_allowed_origin(client: TestClient) -> None:
    allowed = client.get("/health", headers={"Origin": ALLOWED_ORIGIN})
    other = client.get("/health", headers={"Origin": OTHER_ORIGIN})

    assert allowed.headers["access-control-allow-origin"] == ALLOWED_ORIGIN
    assert "access-control-allow-origin" not in other.headers


def test_health_reports_index_stats(client: TestClient) -> None:
    resp = client.get("/health")

    assert resp.status_code == 200
    assert resp.json()["status"] == "ok"
    assert resp.json()["indexStats"] == {"studies": 3}


def test_unhandled_error_returns_a_json_500_without_the_detail(
    client: TestClient, index: MagicMock
) -> None:
    index.side_effect = RuntimeError("secret detail")

    resp = client.get("/health")

    assert resp.status_code == 500
    assert resp.json() == {"detail": "Internal server error"}


def test_lifespan_loads_the_index_and_model_and_stops_the_cleanup_task(index: MagicMock) -> None:
    started, cancelled = [], []

    async def cleanup() -> None:
        started.append(True)
        try:
            await asyncio.Event().wait()
        except asyncio.CancelledError:
            cancelled.append(True)
            raise

    with (
        patch("concept_search.embeddings.get_model") as get_model,
        patch("concept_search.api._cleanup_rate_limiter", cleanup),
        TestClient(app) as client,
    ):
        assert client.get("/health").status_code == 200
        index.assert_called()
        get_model.assert_called_once_with()
        assert started and not cancelled
    assert cancelled


@pytest.mark.parametrize(
    ("headers", "expected"),
    [
        ({"X-Forwarded-For": "203.0.113.7, 10.0.0.1"}, "203.0.113.7"),
        ({}, "testclient"),
    ],
)
def test_rate_limiter_gets_the_client_ip(
    client: TestClient, headers: dict[str, str], expected: str
) -> None:
    with patch.object(
        api_module._rate_limiter, "is_allowed", new=AsyncMock(return_value=False)
    ) as is_allowed:
        resp = client.post("/search", headers=headers, json={"query": "x", "sessionId": "s1"})

    assert resp.status_code == 429
    is_allowed.assert_awaited_once_with(expected)


@pytest.mark.parametrize(
    "body",
    [
        {"query": None, "sessionId": "s1"},
        {"query": "x", "sessionId": None},
        None,
    ],
)
def test_null_in_the_body_is_rejected(client: TestClient, body: dict | None) -> None:
    with patch("concept_search.api.run_conversation") as run:
        resp = client.post("/search", json=body)

    assert resp.status_code == 422
    run.assert_not_called()


@pytest.mark.parametrize("path", ["/search", "/search/filter"])
@pytest.mark.parametrize(
    "form",
    [
        {"data": {"query": "x", "sessionId": "s1"}},
        {"files": {"query": ("q.txt", b"x")}},
    ],
)
def test_form_bodies_are_rejected_without_being_parsed(
    client: TestClient, path: str, form: dict
) -> None:
    with patch("starlette.requests.Request.form", side_effect=AssertionError) as parse:
        resp = client.post(path, **form)

    assert resp.status_code == 422
    parse.assert_not_called()


def test_openapi_documents_the_camel_case_request(client: TestClient) -> None:
    schema = client.get("/openapi.json").json()

    assert set(schema["paths"]) == {"/health", "/search", "/search/filter"}
    assert set(schema["components"]["schemas"]["SearchRequest"]["required"]) == {
        "query",
        "sessionId",
    }
