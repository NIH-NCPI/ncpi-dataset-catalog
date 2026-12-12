import { useBreakpointHelper } from "@databiosphere/findable-ui/lib/hooks/useBreakpointHelper";
import {
  ChatState,
  MESSAGE_TYPE,
} from "@databiosphere/findable-ui/lib/views/ResearchView/state/types";
import { createTheme, ThemeProvider } from "@mui/material";
import { render, RenderResult, screen } from "@testing-library/react";
import { JSX } from "react";
import { PhoneTabProvider } from "../../../phone/provider";
import { Response } from "../../../types/response";
import { Messages } from "./messages";

// jsdom has no matchMedia; each test sets whether the screen is a phone's.
jest.mock("@databiosphere/findable-ui/lib/hooks/useBreakpointHelper", () => ({
  ...jest.requireActual(
    "@databiosphere/findable-ui/lib/hooks/useBreakpointHelper"
  ),
  useBreakpointHelper: jest.fn(),
}));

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
 * Renders the messages on a phone or a wider screen.
 * @param state - Chat state.
 * @param isPhone - Whether the screen is below the sm breakpoint.
 * @returns Render result.
 */
function renderMessages(state: ChatState, isPhone: boolean): RenderResult {
  jest.mocked(useBreakpointHelper).mockReturnValue(isPhone);
  return render(
    <ThemeProvider theme={createTheme()}>
      <PhoneTabProvider>
        <Messages state={state} />
      </PhoneTabProvider>
    </ThemeProvider>
  );
}

/**
 * Renders the messages and returns the stack's child count.
 * @param state - Chat state.
 * @param isPhone - Whether the screen is below the sm breakpoint.
 * @returns Number of elements in the messages stack.
 */
function countStackChildren(state: ChatState, isPhone: boolean): number {
  const { container } = renderMessages(state, isPhone);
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
    expect(countStackChildren(buildState(null, 0), true)).toBe(1);
  });

  it("keeps an answer with no text when it has a See all button", () => {
    expect(countStackChildren(buildState(null, 9), true)).toBe(2);
  });

  it("keeps an answer with text", () => {
    expect(countStackChildren(buildState("Found nothing.", 0), true)).toBe(2);
  });

  it("leaves out an answer with no text but with results on a wider screen", () => {
    expect(countStackChildren(buildState(null, 9), false)).toBe(1);
  });

  it("shows the See all button on a phone", () => {
    renderMessages(buildState("Found 9 studies.", 9), true);
    expect(
      screen.getByRole("button", { name: "See all 9 studies →" })
    ).toBeTruthy();
  });

  it("shows one See all button, after the latest of two answers", () => {
    const state = buildState("Found 9 studies.", 9);
    const [question, answer] = state.messages;
    state.messages = [
      question,
      answer,
      { ...question, createdAt: 3 },
      { ...answer, createdAt: 4 },
    ];
    renderMessages(state, true);
    const buttons = screen.getAllByRole("button");
    expect(buttons).toHaveLength(1);
    const stack = document.querySelector(".MuiStack-root") as Element;
    expect(stack.lastElementChild?.contains(buttons[0])).toBe(true);
  });

  it.each([
    [true, true, true],
    [true, false, false],
    [false, true, false],
  ])(
    "on a phone %s, while loading %s, shows the loading icon: %s",
    (isPhone, loading, shown) => {
      const state = buildState("Found 9 studies.", 9);
      state.status = { loading };
      renderMessages(state, isPhone);
      expect(screen.queryByRole("status", { name: "Searching" }) !== null).toBe(
        shown
      );
    }
  );

  it("renders no See all button on a wider screen", () => {
    renderMessages(buildState("Found 9 studies.", 9), false);
    expect(screen.queryByRole("button")).toBeNull();
  });
});
