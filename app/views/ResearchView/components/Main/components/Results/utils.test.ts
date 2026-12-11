import type { ChatState } from "@databiosphere/findable-ui/lib/views/ResearchView/state/types";
import { MESSAGE_TYPE } from "@databiosphere/findable-ui/lib/views/ResearchView/state/types";
import type { Response } from "../../../../types/response";
import { STATUS } from "./types";
import { getResultsView } from "./utils";

const EMPTY_RESPONSE = {
  intent: "study",
  message: null,
  query: { mentions: [], message: null },
  studies: [],
  timing: { lookupMs: 0, pipelineMs: 0, totalMs: 0 },
  totalStudies: 0,
  totalVariables: 0,
  variables: [],
} as Response;

/**
 * Builds a chat state whose last message is the given one.
 * @param message - Last message.
 * @returns Chat state.
 */
function buildState(message: ChatState["messages"][number]): ChatState {
  return { messages: [message], status: { loading: false } };
}

describe("getResultsView", () => {
  it("shows a failed request as an error, not as no results", () => {
    const view = getResultsView(
      buildState({
        createdAt: 0,
        error: "Search failed (502)",
        type: MESSAGE_TYPE.ERROR,
      })
    );
    expect(view).toEqual({
      message: expect.objectContaining({ error: "Search failed (502)" }),
      status: STATUS.ERROR,
    });
  });

  it("shows an answer with no studies or variables as not found", () => {
    const view = getResultsView(
      buildState({
        createdAt: 0,
        response: EMPTY_RESPONSE,
        type: MESSAGE_TYPE.ASSISTANT,
      })
    );
    expect(view.status).toBe(STATUS.NOT_FOUND);
  });
});
