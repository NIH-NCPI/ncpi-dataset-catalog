"""Contract tests for how the backend drives pydantic-ai and pydantic-evals.

Models are ``FunctionModel``s, or an ``AnthropicModel`` whose client method is
replaced and whose base URL is unroutable, so no test here reaches a provider.
"""

from __future__ import annotations

import pytest
from anthropic import AsyncAnthropic
from anthropic.types.beta import BetaMessage, BetaTextBlock, BetaUsage
from pydantic_ai import models
from pydantic_ai.exceptions import UsageLimitExceeded
from pydantic_ai.messages import (
    ModelMessage,
    ModelRequest,
    ModelResponse,
    SystemPromptPart,
    TextPart,
    ToolCallPart,
    ToolReturnPart,
    UserPromptPart,
)
from pydantic_ai.models.anthropic import AnthropicModel
from pydantic_ai.models.function import AgentInfo, FunctionModel
from pydantic_ai.providers.anthropic import AnthropicProvider

from concept_search import conversation_agent, resolve_agent
from concept_search.models import ConceptMatch, Facet, QueryModel, RawMention

# A turn serialized by ``serialize_history`` under pydantic-ai-slim 1.67.0, as a
# session store holds it. The system prompt text is shortened; the shape is not.
_HISTORY_FROM_1_67 = [
    {
        "parts": [
            {
                "content": "You are the search assistant for the NCPI Dataset Catalog.",
                "timestamp": "2026-12-06T00:06:02.901749Z",
                "dynamic_ref": None,
                "part_kind": "system-prompt",
            },
            {
                "content": "[Current search: empty — no filters committed yet.]\n\n"
                "<user_input>\nhow many studies?\n</user_input>",
                "timestamp": "2026-12-06T00:06:02.901975Z",
                "part_kind": "user-prompt",
            },
        ],
        "timestamp": "2026-12-06T00:06:02.902159Z",
        "instructions": None,
        "kind": "request",
        "run_id": "ca07e1d3-8cb2-45e2-a449-d09ff8ca826b",
        "metadata": None,
    },
    {
        "parts": [
            {
                "tool_name": "query_catalog",
                "args": {"operation": "count"},
                "tool_call_id": "call_1",
                "id": None,
                "provider_name": None,
                "provider_details": None,
                "part_kind": "tool-call",
            }
        ],
        "usage": {
            "input_tokens": 1961,
            "cache_write_tokens": 0,
            "cache_read_tokens": 0,
            "output_tokens": 5,
            "input_audio_tokens": 0,
            "cache_audio_read_tokens": 0,
            "output_audio_tokens": 0,
            "details": {},
        },
        "model_name": "function:fn:",
        "timestamp": "2026-12-06T00:06:02.902591Z",
        "kind": "response",
        "provider_name": None,
        "provider_url": None,
        "provider_details": None,
        "provider_response_id": None,
        "finish_reason": None,
        "run_id": "ca07e1d3-8cb2-45e2-a449-d09ff8ca826b",
        "metadata": None,
    },
    {
        "parts": [
            {
                "tool_name": "query_catalog",
                "content": {"total_studies": 42},
                "tool_call_id": "call_1",
                "metadata": None,
                "timestamp": "2026-12-06T00:06:02.903458Z",
                "outcome": "success",
                "part_kind": "tool-return",
            }
        ],
        "timestamp": "2026-12-06T00:06:02.903628Z",
        "instructions": None,
        "kind": "request",
        "run_id": "ca07e1d3-8cb2-45e2-a449-d09ff8ca826b",
        "metadata": None,
    },
    {
        "parts": [
            {
                "content": "There are 42 studies.",
                "id": None,
                "provider_name": None,
                "provider_details": None,
                "part_kind": "text",
            }
        ],
        "usage": {
            "input_tokens": 1964,
            "cache_write_tokens": 0,
            "cache_read_tokens": 0,
            "output_tokens": 10,
            "input_audio_tokens": 0,
            "cache_audio_read_tokens": 0,
            "output_audio_tokens": 0,
            "details": {},
        },
        "model_name": "function:fn:",
        "timestamp": "2026-12-06T00:06:02.903875Z",
        "kind": "response",
        "provider_name": None,
        "provider_url": None,
        "provider_details": None,
        "provider_response_id": None,
        "finish_reason": None,
        "run_id": "ca07e1d3-8cb2-45e2-a449-d09ff8ca826b",
        "metadata": None,
    },
]


class _Store:
    study_count = 42


class _Index:
    """Stands in for ConceptIndex in both agents' tools."""

    store = _Store()

    def search_concepts(
        self, query: str, facet: str | None = None, limit: int = 20
    ) -> list[ConceptMatch]:
        return [ConceptMatch(facet=Facet.CONSENT_CODE, study_count=7, value="GRU")]


@pytest.fixture(autouse=True)
def _fresh_agents(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setenv("ANTHROPIC_API_KEY", "test-key-not-used")
    for module in (conversation_agent, resolve_agent):
        monkeypatch.setattr(module, "_agent", None)
        monkeypatch.setattr(module, "_agent_model", None)


def _deps() -> conversation_agent.AgentDeps:
    return conversation_agent.AgentDeps(index=_Index(), query_state=QueryModel())


def _tool_returns(messages: list[ModelMessage]) -> list[ToolReturnPart]:
    return [
        p
        for m in messages
        if isinstance(m, ModelRequest)
        for p in m.parts
        if isinstance(p, ToolReturnPart)
    ]


async def test_orchestrator_sends_prompt_settings_and_tools_and_runs_a_tool() -> None:
    """The orchestrator's prompt, settings and tools reach the model, and a tool call runs."""
    seen: list[AgentInfo] = []

    def model(messages: list[ModelMessage], info: AgentInfo) -> ModelResponse:
        seen.append(info)
        if len(messages) == 1:
            return ModelResponse(
                parts=[ToolCallPart("query_catalog", {"operation": "count"}, tool_call_id="c1")]
            )
        return ModelResponse(parts=[TextPart("There are 42 studies.")])

    agent = conversation_agent._get_agent()
    with agent.override(model=FunctionModel(model)):
        reply, _, history = await conversation_agent.run_conversation("how many?", _deps())

    assert reply == "There are 42 studies."
    info = seen[0]
    assert {t.name for t in info.function_tools} == {
        "query_catalog",
        "resolve_concepts",
        "update_query",
    }
    assert info.model_settings is not None
    assert info.model_settings.get("temperature") == 0.0
    assert info.model_settings.get("anthropic_cache_instructions") is True
    assert info.model_settings.get("anthropic_cache_tool_definitions") is True

    first = history[0]
    assert isinstance(first, ModelRequest)
    system = [p for p in first.parts if isinstance(p, SystemPromptPart)]
    assert system and "NCPI Dataset Catalog" in system[0].content
    user = [p for p in first.parts if isinstance(p, UserPromptPart)]
    assert user[-1].content.endswith("<user_input>\nhow many?\n</user_input>")
    assert [r.content for r in _tool_returns(history)] == [{"total_studies": 42}]


async def test_orchestrator_anthropic_request_carries_cache_and_temperature(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """The Anthropic request body sets temperature and caches the prompt and tools."""
    sent: list[dict] = []

    async def create(**kwargs: object) -> BetaMessage:
        sent.append(kwargs)
        return BetaMessage(
            id="m1",
            content=[BetaTextBlock(type="text", text="ok")],
            model="claude-sonnet-4-6",
            role="assistant",
            stop_reason="end_turn",
            type="message",
            usage=BetaUsage(input_tokens=1, output_tokens=1),
        )

    client = AsyncAnthropic(api_key="test-key-not-used", base_url="http://127.0.0.1:9")
    monkeypatch.setattr(client.beta.messages, "create", create)
    monkeypatch.setattr(models, "ALLOW_MODEL_REQUESTS", True)
    model = AnthropicModel(
        "claude-sonnet-4-6", provider=AnthropicProvider(anthropic_client=client)
    )

    agent = conversation_agent._get_agent()
    with agent.override(model=model):
        reply, _, _ = await conversation_agent.run_conversation("hi", _deps())

    assert reply == "ok"
    body = sent[0]
    assert body["temperature"] == 0.0
    assert "NCPI Dataset Catalog" in body["system"][0]["text"]
    assert body["system"][-1]["cache_control"]["type"] == "ephemeral"
    assert {t["name"] for t in body["tools"]} == {
        "query_catalog",
        "resolve_concepts",
        "update_query",
    }
    assert body["tools"][-1]["cache_control"]["type"] == "ephemeral"


async def test_orchestrator_request_limit_stops_a_tool_loop() -> None:
    """A model that never stops calling tools is cut off at the per-turn request limit."""
    calls = 0

    def model(messages: list[ModelMessage], info: AgentInfo) -> ModelResponse:
        nonlocal calls
        calls += 1
        return ModelResponse(
            parts=[ToolCallPart("query_catalog", {"operation": "count"}, tool_call_id=f"c{calls}")]
        )

    agent = conversation_agent._get_agent()
    with agent.override(model=FunctionModel(model)), pytest.raises(UsageLimitExceeded):
        await conversation_agent.run_conversation("loop", _deps())
    assert calls == conversation_agent._MAX_REQUESTS_PER_TURN


async def test_history_stored_by_pydantic_ai_1_67_continues_a_conversation() -> None:
    """A session history serialized under 1.67.0 loads and is replayed to the model."""
    history = conversation_agent.deserialize_history(_HISTORY_FROM_1_67)
    replayed: list[ModelMessage] = []

    def model(messages: list[ModelMessage], info: AgentInfo) -> ModelResponse:
        replayed.extend(messages)
        return ModelResponse(parts=[TextPart("Still 42.")])

    agent = conversation_agent._get_agent()
    with agent.override(model=FunctionModel(model)):
        reply, _, new_history = await conversation_agent.run_conversation(
            "and now?", _deps(), message_history=history
        )

    assert reply == "Still 42."
    assert len(replayed) == len(_HISTORY_FROM_1_67) + 1
    old_call = replayed[1]
    assert isinstance(old_call, ModelResponse)
    assert isinstance(old_call.parts[0], ToolCallPart)
    assert old_call.parts[0].tool_name == "query_catalog"
    assert old_call.parts[0].args_as_dict() == {"operation": "count"}
    assert [r.content for r in _tool_returns(replayed)] == [{"total_studies": 42}]
    # The new turn's history survives the store round-trip.
    raw = conversation_agent.serialize_history(new_history)
    assert conversation_agent.serialize_history(conversation_agent.deserialize_history(raw)) == raw


async def test_resolve_agent_runs_a_tool_and_returns_structured_output() -> None:
    """The resolve agent calls an index tool, then parses its output tool into ResolveResult."""
    seen: list[AgentInfo] = []

    def model(messages: list[ModelMessage], info: AgentInfo) -> ModelResponse:
        seen.append(info)
        if len(messages) == 1:
            return ModelResponse(
                parts=[
                    ToolCallPart(
                        "search_concepts", {"query": "general research"}, tool_call_id="s1"
                    )
                ]
            )
        assert [r.content for r in _tool_returns(messages)][0][0].value == "GRU"
        output_tool = info.output_tools[0]
        return ModelResponse(
            parts=[
                ToolCallPart(
                    output_tool.name,
                    {
                        "values": ["ignored"],
                        "disambiguation": [
                            {"concept_id": "explicit:GRU", "label": "General research use"},
                            {"concept_id": "explicit:HMB", "label": "Health/medical/biomedical"},
                        ],
                    },
                    tool_call_id="o1",
                )
            ]
        )

    agent = resolve_agent._get_agent()
    mention = RawMention(facets=[Facet.CONSENT_CODE], text="general research")
    with agent.override(model=FunctionModel(model)):
        result = await resolve_agent._run_resolve_uncached(mention, _Index())

    assert len(seen[0].output_tools) == 1
    assert not seen[0].allow_text_output
    assert "search_concepts" in {t.name for t in seen[0].function_tools}
    assert seen[0].model_settings is not None
    assert seen[0].model_settings.get("temperature") == 0.0
    assert result.values == []
    assert [(d.concept_id, d.facet) for d in result.disambiguation] == [
        ("explicit:GRU", Facet.CONSENT_CODE),
        ("explicit:HMB", Facet.CONSENT_CODE),
    ]
    assert result.message is not None and result.message.startswith("Which did you mean?")


async def test_resolve_eval_dataset_scores_a_perfect_task() -> None:
    """pydantic-evals runs the resolve eval dataset and its evaluator end to end."""
    from concept_search.eval_resolve import dataset

    expected = {(c.inputs.text, c.inputs.facets[0]): c.expected_output for c in dataset.cases}

    async def perfect(inputs: RawMention):
        return expected[(inputs.text, inputs.facets[0])]

    report = await dataset.evaluate(perfect, max_concurrency=2, progress=False)

    assert len(report.cases) == len(dataset.cases)
    assert not report.failures
    for case in report.cases:
        assert case.scores["resolve_score"].value == 1.0, case.name
