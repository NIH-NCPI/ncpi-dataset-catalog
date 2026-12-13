import {
  BREAKPOINT_FN_NAME,
  useBreakpointHelper,
} from "@databiosphere/findable-ui/lib/hooks/useBreakpointHelper";
import { useConfig } from "@databiosphere/findable-ui/lib/hooks/useConfig";
import { FIELD_NAME } from "@databiosphere/findable-ui/lib/views/ResearchView/assistant/components/Form/constants";
import { useChatDispatch } from "@databiosphere/findable-ui/lib/views/ResearchView/state/hooks/UseChatDispatch/hook";
import { QueryContext } from "@databiosphere/findable-ui/lib/views/ResearchView/state/query/context";
import { MessageResponse } from "@databiosphere/findable-ui/lib/views/ResearchView/state/types";
import {
  createContext,
  FormEvent,
  JSX,
  ReactNode,
  useCallback,
  useContext,
  useMemo,
  useRef,
} from "react";
import { getSearchApiUrl } from "../../../utils/searchApiUrl";

/**
 * Input placeholder shown from the first search response on, prompting the
 * user to refine the current results rather than start a new search.
 */
const REFINE_PLACEHOLDER = "Refine, e.g. “also where BMI was measured”";

/**
 * Error shown when the search request can't reach the server, in place of the
 * browser's own wording, such as Safari's "Load failed".
 */
const UNREACHABLE_ERROR =
  "Couldn't reach the search service. Check your connection and try again.";

/**
 * Context for multi-turn filter removal.
 */
interface MultiTurnContextValue {
  removeFilter: (facet: string, value: string) => void;
}

export const MultiTurnContext = createContext<MultiTurnContextValue>({
  removeFilter: () => {},
});

/**
 * Hook to access multi-turn context.
 * @returns Multi-turn context value.
 */
export const useMultiTurn = (): MultiTurnContextValue =>
  useContext(MultiTurnContext);

interface MultiTurnQueryProviderProps {
  children: ReactNode;
}

/**
 * Dispatch actions used by the search helpers.
 */
interface SearchDispatch {
  onSetError: (message: string) => void;
  onSetMessage: (data: MessageResponse) => void;
  onSetStatus: (loading: boolean) => void;
}

/**
 * Posts a search request, handling abort, timeout, rate-limit, and errors.
 * Dispatches the response with the refine input placeholder, so the chat input
 * renders, and sizes itself to, that placeholder from then on.
 * @param url - Search API URL.
 * @param body - Request body to send as JSON.
 * @param abortRef - Shared abort controller ref (previous request is aborted).
 * @param dispatch - Chat dispatch actions.
 * @returns The dispatched response, or undefined on error/abort.
 */
async function postSearch(
  url: string,
  body: Record<string, unknown>,
  abortRef: React.RefObject<AbortController | null>,
  dispatch: SearchDispatch
): Promise<MessageResponse | undefined> {
  abortRef.current?.abort();
  const controller = new AbortController();
  abortRef.current = controller;
  const timeout = setTimeout(() => controller.abort(), 90_000);

  try {
    const res = await fetch(url, {
      body: JSON.stringify(body),
      headers: { "Content-Type": "application/json" },
      method: "POST",
      signal: controller.signal,
    }).catch((error: unknown) => {
      // fetch rejects only when the request doesn't complete; an abort is handled below.
      if (controller.signal.aborted) throw error;
      throw new Error(UNREACHABLE_ERROR);
    });

    if (res.status === 429) {
      dispatch.onSetError(
        "You're sending too many requests. Please wait a moment."
      );
      return undefined;
    }
    if (!res.ok) throw new Error(`Search failed (${res.status})`);

    const data: MessageResponse = await res.json();
    const message = {
      ...data,
      inputPlaceholder: REFINE_PLACEHOLDER,
    };
    dispatch.onSetMessage(message);
    return message;
  } catch (error) {
    if (controller.signal.aborted) return undefined;
    const message =
      error instanceof Error ? error.message : "An unknown error occurred.";
    dispatch.onSetError(message);
    return undefined;
  } finally {
    clearTimeout(timeout);
    if (abortRef.current === controller) {
      dispatch.onSetStatus(false);
    }
  }
}

/**
 * Provider that drives the conversational search. Every submission goes to the
 * `/search` endpoint with a client-generated `sessionId`; the backend owns the
 * multi-turn conversation state keyed by that id, so the client sends no prior
 * query. Filter-chip removals post to `/search/filter`.
 * @param props - Component props.
 * @param props.children - Children to render.
 * @returns Provider wrapping children with multi-turn context.
 */
export function MultiTurnQueryProvider({
  children,
}: MultiTurnQueryProviderProps): JSX.Element {
  const { config } = useConfig();
  const submitUrl = getSearchApiUrl(config.ai?.url);
  const dispatch = useChatDispatch();
  const bpDownSm = useBreakpointHelper(BREAKPOINT_FN_NAME.DOWN, "sm");
  // Conversation id created lazily on first submission so the backend can key
  // multi-turn state. This provider is mounted app-wide (in _app), so one id per
  // app session is sufficient; the agent handles new-topic resets server-side.
  const sessionIdRef = useRef<string>("");
  const abortRef = useRef<AbortController | null>(null);

  /**
   * Submits a query to the agent search API under the current session.
   * @param e - Form event used to prevent default submission and access the form element.
   * @param payload - Payload containing the query string.
   * @param options - Callbacks for the submit lifecycle.
   */
  const onSubmit = useCallback(
    async (
      e: FormEvent<HTMLFormElement>,
      payload: { query: string },
      options: {
        onError?: (error: Error) => void;
        onMutate?: (form: HTMLFormElement, query: string) => void;
        onSettled?: (form: HTMLFormElement) => void;
        onSuccess?: (data: unknown) => void;
        status: { loading: boolean };
      }
    ): Promise<void> => {
      e.preventDefault();

      if (options.status.loading) return;

      const query = payload.query.trim();
      if (!query) return;
      if (!submitUrl) {
        // Empty only on misconfiguration (no config.ai.url / env var). Fail loud
        // rather than leaving the box silently unresponsive.
        dispatch.onSetError(
          "Search is unavailable — the API endpoint is not configured."
        );
        options.onError?.(new Error("Search API URL is not configured."));
        return;
      }

      const form = e.currentTarget;

      // Build the request body before mutating UI state. crypto.randomUUID()
      // throws on a non-secure origin (HTTP outside localhost); doing it here
      // surfaces a visible error instead of leaving the form stuck loading.
      const body: Record<string, unknown> = { query };
      try {
        if (!sessionIdRef.current) sessionIdRef.current = crypto.randomUUID();
      } catch {
        dispatch.onSetError("Search needs a secure (HTTPS) connection.");
        options.onError?.(new Error("Failed to start a search session."));
        return;
      }
      body.sessionId = sessionIdRef.current;

      dispatch.onSetQuery(query);
      dispatch.onSetStatus(true);
      form.reset();
      // findable-ui focuses the input when its form resets. On a phone that would
      // keep the keyboard open over the answer, after a chip tap or a typed
      // question. Some chip forms, such as the Results tab's welcome and
      // /example-queries, have no input.
      if (bpDownSm) {
        const prompt = form.elements.namedItem(FIELD_NAME.AI_PROMPT);
        if (prompt instanceof HTMLElement) prompt.blur();
      }
      options.onMutate?.(form, query);

      const data = await postSearch(submitUrl, body, abortRef, dispatch);
      if (data) {
        options.onSuccess?.(data);
      } else {
        options.onError?.(new Error("Search request failed"));
      }
      options.onSettled?.(form);
    },
    [bpDownSm, dispatch, submitUrl]
  );

  const queryContextValue = useMemo(() => ({ onSubmit }), [onSubmit]);

  const removeFilter = useCallback(
    (facet: string, value: string): void => {
      // Conversation state lives server-side, keyed by sessionId; ask the backend
      // to drop the value from the session's query (#382).
      if (!sessionIdRef.current || !submitUrl) return;
      dispatch.onSetStatus(true);
      postSearch(
        `${submitUrl}/filter`,
        { facet, sessionId: sessionIdRef.current, value },
        abortRef,
        dispatch
      );
    },
    [dispatch, submitUrl]
  );

  return (
    <QueryContext.Provider value={queryContextValue}>
      <MultiTurnContext.Provider value={{ removeFilter }}>
        {children}
      </MultiTurnContext.Provider>
    </QueryContext.Provider>
  );
}
