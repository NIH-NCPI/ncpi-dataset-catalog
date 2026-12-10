import {
  ChatState,
  MESSAGE_TYPE,
} from "@databiosphere/findable-ui/lib/views/ResearchView/state/types";
import { createTheme, ThemeProvider } from "@mui/material";
import { render } from "@testing-library/react";
import { JSX } from "react";
import { PhoneTabProvider } from "../../../phone/provider";
import { Response } from "../../../types/response";
import { Messages } from "./messages";

// findable-ui's markdown renderer loads ESM-only packages Jest can't run.
// Like findable-ui's AssistantMessage, the stub renders nothing for an answer
// with no text.
jest.mock(
  "@databiosphere/findable-ui/lib/views/ResearchView/assistant/components/Messages/selector/messageSelector",
  () => ({
    MessageSelector: ({
      message,
    }: {
      message: { response?: { message: string | null }; text?: string };
    }): JSX.Element | null => {
      const text = message.response ? message.response.message : message.text;
      return text ? <p>{text}</p> : null;
    },
  })
);

/**
 * Builds a chat with a question and an answer with the given text and totals.
 * @param message - Answer text.
 * @param totalStudies - Study count.
 * @returns Chat state.
 */
function buildState(message: string | null, totalStudies: number): ChatState {
  const response = {
    intent: "study",
    message,
    query: { mentions: [], message: null },
    studies: [],
    timing: { lookupMs: 0, pipelineMs: 0, totalMs: 0 },
    totalStudies,
    totalVariables: 0,
    variables: [],
  } as Response;
  return {
    messages: [
      { createdAt: 1, text: "diabetes studies", type: MESSAGE_TYPE.USER },
      { createdAt: 2, response, type: MESSAGE_TYPE.ASSISTANT },
    ],
    status: { loading: false },
  };
}

/**
 * Renders the messages and returns the stack's child count.
 * @param state - Chat state.
 * @returns Number of elements in the messages stack.
 */
function countStackChildren(state: ChatState): number {
  const { container } = render(
    <ThemeProvider theme={createTheme()}>
      <PhoneTabProvider>
        <Messages state={state} />
      </PhoneTabProvider>
    </ThemeProvider>
  );
  return (container.querySelector(".MuiStack-root") as Element)
    .childElementCount;
}

describe("Messages", () => {
  // jsdom has no scrollTo, which findable-ui's useScroll calls.
  beforeAll(() => {
    Element.prototype.scrollTo = jest.fn();
  });

  afterAll(() => {
    delete (Element.prototype as Partial<Element>).scrollTo;
  });

  it("leaves out an answer with no text and no See all button", () => {
    expect(countStackChildren(buildState(null, 0))).toBe(1);
  });

  it("keeps an answer with no text when it has a See all button", () => {
    expect(countStackChildren(buildState(null, 9))).toBe(2);
  });

  it("keeps an answer with text", () => {
    expect(countStackChildren(buildState("Found nothing.", 0))).toBe(2);
  });
});
