/* eslint-disable @typescript-eslint/explicit-function-return-type -- test helpers */
import { useQuery } from "@databiosphere/findable-ui/lib/views/ResearchView/state/query/hooks/UseQuery/hook";
import { act, renderHook } from "@testing-library/react";
import { FormEvent, ReactNode, useContext } from "react";
import { MultiTurnContext, MultiTurnQueryProvider } from "./form";

// --- Mocks ---

const mockDispatch = {
  onSetError: jest.fn(),
  onSetMessage: jest.fn(),
  onSetQuery: jest.fn(),
  onSetStatus: jest.fn(),
};

jest.mock("@databiosphere/findable-ui/lib/hooks/useConfig", () => ({
  useConfig: (): any => ({
    config: { ai: { url: "https://test-api/search" } },
  }),
}));

jest.mock(
  "@databiosphere/findable-ui/lib/views/ResearchView/state/hooks/UseChatDispatch/hook",
  () => ({
    useChatDispatch: (): any => mockDispatch,
  })
);

// jsdom has no matchMedia; a test sets whether the screen is a phone's.
const mockBpDownSm = jest.fn(() => false);
jest.mock("@databiosphere/findable-ui/lib/hooks/useBreakpointHelper", () => ({
  ...jest.requireActual(
    "@databiosphere/findable-ui/lib/hooks/useBreakpointHelper"
  ),
  useBreakpointHelper: (): boolean => mockBpDownSm(),
}));

jest.mock("../../../utils/searchApiUrl", () => ({
  getSearchApiUrl: (url: string): string => url || "",
}));

// --- Helpers ---

// findable-ui's `track` pushes to `window.dataLayer` only when it exists, as it
// does once Google Tag Manager loads; the tests install an empty one.
const dataLayerWindow = window as Window & { dataLayer?: unknown[] };

const CHAT_SUBMITTED_ENTRY = { event: "chat_submitted", params: undefined };

const installDataLayer = (): void => {
  dataLayerWindow.dataLayer = [];
};

const mockFormEvent = (): FormEvent<HTMLFormElement> =>
  ({
    currentTarget: { reset: jest.fn() } as unknown as HTMLFormElement,
    preventDefault: jest.fn(),
    target: { reset: jest.fn() } as unknown as EventTarget,
  }) as unknown as FormEvent<HTMLFormElement>;

const defaultOptions = {
  status: { loading: false },
};

const okResponse = () => ({
  json: () =>
    Promise.resolve({
      intent: "study",
      message: "Here are diabetes studies.",
      query: {
        intent: "study",
        mentions: [
          { facet: "focus", originalText: "diabetes", values: ["DM"] },
        ],
        message: null,
      },
      timing: { lookupMs: 0, pipelineMs: 0, totalMs: 0 },
    }),
  ok: true,
  status: 200,
});

const removeDataLayer = (): void => {
  delete dataLayerWindow.dataLayer;
};

// jsdom does not implement crypto.randomUUID; stub it with incrementing ids so
// tests can prove the session id is generated once and reused across turns.
let uuidCounter = 0;
const originalRandomUUID = Object.getOwnPropertyDescriptor(
  crypto,
  "randomUUID"
);

const restoreRandomUUID = (): void => {
  if (originalRandomUUID) {
    Object.defineProperty(crypto, "randomUUID", originalRandomUUID);
  } else {
    delete (crypto as { randomUUID?: unknown }).randomUUID;
  }
};

const stubRandomUUID = (): void => {
  Object.defineProperty(crypto, "randomUUID", {
    configurable: true,
    value: () => `uuid-${++uuidCounter}`,
  });
};

/**
 * Returns onSubmit from useQuery, as forms get it, over MultiTurnQueryProvider.
 * @returns Hook result with onSubmit.
 */
function renderOnSubmit() {
  return renderHook(() => useQuery(), {
    wrapper: ({ children }: { children: ReactNode }) => (
      <MultiTurnQueryProvider>{children}</MultiTurnQueryProvider>
    ),
  });
}

/**
 * Renders both the query and multi-turn contexts from one provider instance.
 * @returns Hook result with onSubmit and removeFilter.
 */
function renderBoth() {
  return renderHook(
    () => ({
      multiTurn: useContext(MultiTurnContext),
      query: useQuery(),
    }),
    {
      wrapper: ({ children }: { children: ReactNode }) => (
        <MultiTurnQueryProvider>{children}</MultiTurnQueryProvider>
      ),
    }
  );
}

// --- Tests ---

describe("MultiTurnQueryProvider onSubmit", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockBpDownSm.mockReturnValue(false);
    uuidCounter = 0;
    stubRandomUUID();
    global.fetch = jest.fn().mockResolvedValue(okResponse());
    installDataLayer();
  });

  afterEach(() => {
    restoreRandomUUID();
    removeDataLayer();
  });

  it("posts to the agent endpoint with sessionId and no previousQuery", async () => {
    const { result } = renderOnSubmit();

    await act(async () => {
      await result.current.onSubmit(
        mockFormEvent(),
        { query: "diabetes studies" },
        defaultOptions
      );
    });

    const [calledUrl, init] = (global.fetch as jest.Mock).mock.calls[0];
    expect(calledUrl).toBe("https://test-api/search");
    const body = JSON.parse(init.body);
    expect(body.query).toBe("diabetes studies");
    expect(body.sessionId).toBe("uuid-1");
    expect(body).not.toHaveProperty("previousQuery");
  });

  it("pushes one chat_submitted event per query, without the query text", async () => {
    const { result } = renderOnSubmit();

    await act(async () => {
      await result.current.onSubmit(
        mockFormEvent(),
        { query: "diabetes studies" },
        defaultOptions
      );
    });
    await act(async () => {
      await result.current.onSubmit(
        mockFormEvent(),
        { query: "only on BDC" },
        defaultOptions
      );
    });

    expect(dataLayerWindow.dataLayer).toStrictEqual([
      CHAT_SUBMITTED_ENTRY,
      CHAT_SUBMITTED_ENTRY,
    ]);
  });

  it.each([
    [true, true, false],
    [true, false, false],
    [false, true, true],
    [false, false, true],
  ])(
    "on a phone %s, after a chip %s, leaves the prompt focused: %s",
    async (isPhone, fromChip, focused) => {
      mockBpDownSm.mockReturnValue(isPhone);
      const form = document.createElement("form");
      const prompt = document.createElement("textarea");
      prompt.name = "ai-prompt";
      const submitter = document.createElement("button");
      if (fromChip) submitter.dataset.query = "diabetes studies";
      form.append(prompt, submitter);
      document.body.append(form);
      // findable-ui focuses the prompt when the form resets.
      form.addEventListener("reset", () => prompt.focus());
      const { result } = renderOnSubmit();

      await act(async () => {
        await result.current.onSubmit(
          {
            currentTarget: form,
            nativeEvent: { submitter },
            preventDefault: jest.fn(),
          } as unknown as FormEvent<HTMLFormElement>,
          { query: "diabetes studies" },
          defaultOptions
        );
      });

      expect(document.activeElement === prompt).toBe(focused);
      form.remove();
    }
  );

  it("sends a chip's search on a phone from a form with no prompt input", async () => {
    // The Results tab's welcome and /example-queries submit chips this way.
    mockBpDownSm.mockReturnValue(true);
    const form = document.createElement("form");
    const chip = document.createElement("button");
    chip.dataset.query = "diabetes studies";
    form.append(chip);
    const { result } = renderOnSubmit();

    await act(async () => {
      await result.current.onSubmit(
        {
          currentTarget: form,
          nativeEvent: { submitter: chip },
          preventDefault: jest.fn(),
        } as unknown as FormEvent<HTMLFormElement>,
        { query: "diabetes studies" },
        defaultOptions
      );
    });

    expect(global.fetch).toHaveBeenCalledTimes(1);
  });

  it("reuses the same sessionId across turns", async () => {
    const { result } = renderOnSubmit();

    await act(async () => {
      await result.current.onSubmit(
        mockFormEvent(),
        { query: "diabetes studies" },
        defaultOptions
      );
    });
    await act(async () => {
      await result.current.onSubmit(
        mockFormEvent(),
        { query: "only on BDC" },
        defaultOptions
      );
    });

    const calls = (global.fetch as jest.Mock).mock.calls;
    const firstBody = JSON.parse(calls[0][1].body);
    const secondBody = JSON.parse(calls[1][1].body);
    expect(secondBody.sessionId).toBe(firstBody.sessionId);
    expect(secondBody).not.toHaveProperty("previousQuery");
  });

  it("dispatches the response with the refine input placeholder", async () => {
    const onSuccess = jest.fn();
    const { result } = renderOnSubmit();

    await act(async () => {
      await result.current.onSubmit(
        mockFormEvent(),
        { query: "diabetes studies" },
        { ...defaultOptions, onSuccess }
      );
    });

    const [message] = mockDispatch.onSetMessage.mock.calls[0];
    expect(message.inputPlaceholder).toMatch(/^Refine/);
    expect(onSuccess).toHaveBeenCalledWith(message);
  });

  it("shows a readable error when the request can't reach the server", async () => {
    global.fetch = jest.fn().mockRejectedValue(new TypeError("Load failed"));
    const { result } = renderOnSubmit();

    await act(async () => {
      await result.current.onSubmit(
        mockFormEvent(),
        { query: "diabetes studies" },
        defaultOptions
      );
    });

    expect(mockDispatch.onSetError).toHaveBeenCalledWith(
      "Couldn't reach the search service. Check your connection and try again."
    );
  });

  it("shows the status when the server responds with an error", async () => {
    global.fetch = jest
      .fn()
      .mockResolvedValue({ ok: false, status: 500 } as Response);
    const { result } = renderOnSubmit();

    await act(async () => {
      await result.current.onSubmit(
        mockFormEvent(),
        { query: "diabetes studies" },
        defaultOptions
      );
    });

    expect(mockDispatch.onSetError).toHaveBeenCalledWith("Search failed (500)");
  });

  it("does not submit when loading", async () => {
    const { result } = renderOnSubmit();

    await act(async () => {
      await result.current.onSubmit(
        mockFormEvent(),
        { query: "test" },
        {
          status: { loading: true },
        }
      );
    });

    expect(global.fetch).not.toHaveBeenCalled();
    expect(dataLayerWindow.dataLayer).toEqual([]);
  });

  it("does not submit whitespace-only queries", async () => {
    const { result } = renderOnSubmit();

    await act(async () => {
      await result.current.onSubmit(
        mockFormEvent(),
        { query: "   " },
        defaultOptions
      );
    });

    expect(global.fetch).not.toHaveBeenCalled();
    expect(dataLayerWindow.dataLayer).toEqual([]);
  });

  it("surfaces an error and does not get stuck when session id generation fails", async () => {
    Object.defineProperty(crypto, "randomUUID", {
      configurable: true,
      value: () => {
        throw new Error("insecure context");
      },
    });
    const onError = jest.fn();
    const { result } = renderOnSubmit();

    await act(async () => {
      await result.current.onSubmit(
        mockFormEvent(),
        { query: "diabetes studies" },
        { ...defaultOptions, onError }
      );
    });

    expect(global.fetch).not.toHaveBeenCalled();
    expect(onError).toHaveBeenCalled();
    expect(mockDispatch.onSetError).toHaveBeenCalled();
    // Loading was never entered, so the UI cannot be stuck.
    expect(mockDispatch.onSetStatus).not.toHaveBeenCalledWith(true);
    expect(dataLayerWindow.dataLayer).toEqual([]);
  });
});

describe("MultiTurnQueryProvider removeFilter", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockBpDownSm.mockReturnValue(false);
    uuidCounter = 0;
    stubRandomUUID();
    global.fetch = jest.fn().mockResolvedValue(okResponse());
    installDataLayer();
  });

  afterEach(() => {
    restoreRandomUUID();
    removeDataLayer();
  });

  it("posts to the agent filter endpoint with sessionId and no previousQuery", async () => {
    const { result } = renderBoth();

    // Establish the session with a first submission.
    await act(async () => {
      await result.current.query.onSubmit(
        mockFormEvent(),
        { query: "diabetes studies" },
        defaultOptions
      );
    });

    await act(async () => {
      result.current.multiTurn.removeFilter("focus", "DM");
      await new Promise((r) => setTimeout(r, 0));
    });

    const calls = (global.fetch as jest.Mock).mock.calls;
    expect(calls).toHaveLength(2);
    const [calledUrl, init] = calls[1];
    expect(calledUrl).toBe("https://test-api/search/filter");
    const body = JSON.parse(init.body);
    expect(body).toEqual({ facet: "focus", sessionId: "uuid-1", value: "DM" });
    // Removing a filter re-runs the search but is not a submitted query.
    expect(dataLayerWindow.dataLayer).toStrictEqual([CHAT_SUBMITTED_ENTRY]);
  });

  it("dispatches the filter response with the refine input placeholder", async () => {
    const { result } = renderBoth();

    // Establish the session with a first submission.
    await act(async () => {
      await result.current.query.onSubmit(
        mockFormEvent(),
        { query: "diabetes studies" },
        defaultOptions
      );
    });

    await act(async () => {
      result.current.multiTurn.removeFilter("focus", "DM");
      await new Promise((r) => setTimeout(r, 0));
    });

    expect(mockDispatch.onSetMessage).toHaveBeenCalledTimes(2);
    const [message] = mockDispatch.onSetMessage.mock.calls[1];
    expect(message.inputPlaceholder).toMatch(/^Refine/);
  });

  it("is a no-op before a session exists", async () => {
    const { result } = renderBoth();

    await act(async () => {
      result.current.multiTurn.removeFilter("focus", "DM");
      await new Promise((r) => setTimeout(r, 0));
    });

    expect(global.fetch).not.toHaveBeenCalled();
  });
});

/* eslint-enable @typescript-eslint/explicit-function-return-type -- re-enable after test helpers */
