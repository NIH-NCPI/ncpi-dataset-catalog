"""FastMCP reads its settings through pydantic-settings when the server is built.

``mcp_catalog/server.py`` builds ``FastMCP("ncpi-catalog")`` at import time.
FastMCP's ``Settings`` class is a pydantic-settings ``BaseSettings`` that reads
``FASTMCP_*`` environment variables and the ``.env`` file in the working
directory. ``python -m mcp_catalog`` runs from ``backend/``, where ``.env``
holds the app's own keys, so the server must start with those keys present.
"""

from __future__ import annotations

from pathlib import Path

import pytest
from mcp.server.fastmcp import FastMCP


def test_server_builds_with_app_env_file(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> None:
    (tmp_path / ".env").write_text(
        "ANTHROPIC_API_KEY=placeholder-not-a-key\n"
        "CONCEPT_SEARCH_UNRELATED=1\n"
        "FASTMCP_LOG_LEVEL=WARNING\n"
    )
    monkeypatch.chdir(tmp_path)
    monkeypatch.setenv("FASTMCP_DEBUG", "true")

    server = FastMCP("ncpi-catalog")

    assert server.name == "ncpi-catalog"
    assert server.settings.log_level in {"INFO", "WARNING"}
    assert isinstance(server.settings.port, int)
    # Keys without the FASTMCP_ prefix are ignored, not loaded into settings.
    assert not hasattr(server.settings, "anthropic_api_key")
    assert not hasattr(server.settings, "concept_search_unrelated")


def test_server_builds_without_env_file(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.chdir(tmp_path)
    for name in ("FASTMCP_LOG_LEVEL", "FASTMCP_PORT", "FASTMCP_DEBUG"):
        monkeypatch.delenv(name, raising=False)

    server = FastMCP("ncpi-catalog")

    assert server.settings.log_level == "INFO"
    assert server.settings.port == 8000
    assert server.settings.debug is False
