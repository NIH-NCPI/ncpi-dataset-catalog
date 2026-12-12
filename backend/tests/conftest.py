"""Shared test fixtures."""

from __future__ import annotations

from unittest.mock import AsyncMock, patch

import pytest
from pydantic_ai import models


@pytest.fixture(autouse=True)
def _no_model_requests(monkeypatch: pytest.MonkeyPatch) -> None:
    """Make pydantic-ai raise instead of sending a request to a real LLM."""
    monkeypatch.setattr(models, "ALLOW_MODEL_REQUESTS", False)


@pytest.fixture(autouse=True)
def _bypass_rate_limiter():
    """Disable the per-IP rate limiter for all tests."""
    with patch(
        "concept_search.api._rate_limiter.is_allowed",
        new_callable=AsyncMock,
        return_value=True,
    ):
        yield
