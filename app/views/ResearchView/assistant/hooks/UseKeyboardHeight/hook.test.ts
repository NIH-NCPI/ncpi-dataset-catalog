import { act, renderHook } from "@testing-library/react";
import { useKeyboardHeight } from "./hook";

const WINDOW_HEIGHT = 664;

type VisualViewportStub = EventTarget & {
  height: number;
  offsetTop: number;
  scale: number;
};

/**
 * Replaces `window.visualViewport` with an event target whose height the test sets.
 * @returns The stub.
 */
function stubVisualViewport(): VisualViewportStub {
  const viewport = Object.assign(new EventTarget(), {
    height: WINDOW_HEIGHT,
    offsetTop: 0,
    scale: 1,
  });
  Object.defineProperty(window, "visualViewport", {
    configurable: true,
    value: viewport,
  });
  Object.defineProperty(window, "innerHeight", {
    configurable: true,
    value: WINDOW_HEIGHT,
  });
  Object.defineProperty(document.documentElement, "clientHeight", {
    configurable: true,
    value: WINDOW_HEIGHT,
  });
  return viewport;
}

/**
 * Sets the stub's height and fires its resize event.
 * @param viewport - Visual viewport stub.
 * @param height - New height in px.
 */
function resize(viewport: VisualViewportStub, height: number): void {
  act(() => {
    viewport.height = height;
    viewport.dispatchEvent(new Event("resize"));
  });
}

describe("useKeyboardHeight", () => {
  // jsdom has no window.scrollTo.
  beforeEach(() => {
    window.scrollTo = jest.fn();
  });

  it("detects the keyboard when innerHeight shrinks with it, as on iOS 27", () => {
    const viewport = stubVisualViewport();
    const { result } = renderHook(() => useKeyboardHeight(true));
    Object.defineProperty(window, "innerHeight", {
      configurable: true,
      value: 344,
    });
    resize(viewport, 344);
    expect(result.current).toBe(344);
  });

  it("scrolls back to the top each time iOS scrolls while the keyboard is open", () => {
    const viewport = stubVisualViewport();
    renderHook(() => useKeyboardHeight(true));
    viewport.offsetTop = 331;
    resize(viewport, 344);
    expect(window.scrollTo).toHaveBeenCalledTimes(1);
    expect(window.scrollTo).toHaveBeenLastCalledWith(0, 0);
    viewport.offsetTop = 133;
    viewport.dispatchEvent(new Event("scroll"));
    expect(window.scrollTo).toHaveBeenCalledTimes(2);
  });

  it("doesn't scroll when the page is already at the top", () => {
    const viewport = stubVisualViewport();
    renderHook(() => useKeyboardHeight(true));
    resize(viewport, 344);
    viewport.dispatchEvent(new Event("scroll"));
    expect(window.scrollTo).not.toHaveBeenCalled();
  });

  it("leaves the scroll alone while the keyboard is closed", () => {
    const viewport = stubVisualViewport();
    renderHook(() => useKeyboardHeight(true));
    viewport.offsetTop = 133;
    viewport.dispatchEvent(new Event("scroll"));
    expect(window.scrollTo).not.toHaveBeenCalled();
  });

  it("returns the visual viewport's height once it shrinks while focused", () => {
    const viewport = stubVisualViewport();
    const { result } = renderHook(() => useKeyboardHeight(true));
    expect(result.current).toBeNull();
    resize(viewport, 373);
    expect(result.current).toBe(373);
  });

  it("returns the height at once when the viewport is already short on focus", () => {
    const viewport = stubVisualViewport();
    viewport.height = 373;
    const { result } = renderHook(() => useKeyboardHeight(true));
    expect(result.current).toBe(373);
  });

  it("returns null while focused with no shrink, as with autofocus and no keyboard", () => {
    const viewport = stubVisualViewport();
    const { result } = renderHook(() => useKeyboardHeight(true));
    resize(viewport, WINDOW_HEIGHT);
    expect(result.current).toBeNull();
  });

  it("returns null while pinch-zoomed, which also shrinks the visual viewport", () => {
    const viewport = stubVisualViewport();
    viewport.scale = 2;
    const { result } = renderHook(() => useKeyboardHeight(true));
    resize(viewport, WINDOW_HEIGHT / 2);
    expect(result.current).toBeNull();
  });

  it("returns null and stops listening after blur", () => {
    const viewport = stubVisualViewport();
    const removeSpy = jest.spyOn(viewport, "removeEventListener");
    const heights: (number | null)[] = [];
    const { rerender, result } = renderHook(
      ({ focused }) => {
        const height = useKeyboardHeight(focused);
        heights.push(height);
        return height;
      },
      { initialProps: { focused: true } }
    );
    resize(viewport, 373);
    const blurIndex = heights.length;
    rerender({ focused: false });
    // No render after blur, not even the first, may return the old height.
    expect(heights.slice(blurIndex)).not.toContain(373);
    expect(result.current).toBeNull();
    expect(removeSpy).toHaveBeenCalledWith("resize", expect.any(Function));
    expect(removeSpy).toHaveBeenCalledWith("scroll", expect.any(Function));
    resize(viewport, 300);
    expect(result.current).toBeNull();
  });

  it("does not return the old height when focus comes back with the keyboard closed", () => {
    const viewport = stubVisualViewport();
    const heights: (number | null)[] = [];
    const { rerender } = renderHook(
      ({ focused }) => {
        const height = useKeyboardHeight(focused);
        heights.push(height);
        return height;
      },
      { initialProps: { focused: true } }
    );
    resize(viewport, 373);
    rerender({ focused: false });
    viewport.height = WINDOW_HEIGHT;
    const focusIndex = heights.length;
    rerender({ focused: true });
    expect(heights.slice(focusIndex)).not.toContain(373);
  });
});
