"""Run the real pydantic-ai agents end to end against a local FunctionModel.

No LLM is called. These cover the ``Agent.run`` path (graph run, tracing via
``opentelemetry-api``) that the tool-level unit tests stub out.
"""

from __future__ import annotations

from pydantic_ai.messages import ModelMessage, ModelResponse, TextPart, ToolCallPart
from pydantic_ai.models.function import AgentInfo, FunctionModel

from concept_search import conversation_agent, resolve_agent
from concept_search.conversation_agent import AgentDeps, run_conversation
from concept_search.models import Facet, QueryModel, RawMention


def _reply_text(messages: list[ModelMessage], info: AgentInfo) -> ModelResponse:
    return ModelResponse(parts=[TextPart("Here are the studies.")])


def _reply_resolved(messages: list[ModelMessage], info: AgentInfo) -> ModelResponse:
    return ModelResponse(parts=[ToolCallPart(info.output_tools[0].name, {"values": ["female"]})])


async def test_run_conversation_completes_a_turn(monkeypatch) -> None:
    monkeypatch.setattr(conversation_agent, "_agent", None)
    monkeypatch.setattr(conversation_agent, "_agent_model", None)
    deps = AgentDeps(index=None, query_state=QueryModel())

    reply, query, history = await run_conversation(
        "studies on asthma", deps, model=FunctionModel(_reply_text)
    )

    assert reply == "Here are the studies."
    assert query == QueryModel()
    assert len(history) == 2


async def test_resolve_single_facet_returns_structured_output(monkeypatch) -> None:
    monkeypatch.setattr(resolve_agent, "_agent", None)
    monkeypatch.setattr(resolve_agent, "_agent_model", None)
    mention = RawMention(facets=[Facet.SEX], text="women")

    result = await resolve_agent._resolve_single_facet(
        mention, Facet.SEX, index=None, model=FunctionModel(_reply_resolved)
    )

    assert result.values == ["female"]
