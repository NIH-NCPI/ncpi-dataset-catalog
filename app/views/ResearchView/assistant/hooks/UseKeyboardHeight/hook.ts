import { useEffect, useState } from "react";

/**
 * Returns the visual viewport's height while the input has focus and the
 * visual viewport, at normal zoom, is shorter than the page, as when an
 * on-screen keyboard is open. Meanwhile it keeps the window scrolled to its top.
 * @param focused - Whether the input has focus.
 * @returns The visual viewport's height in px, or null.
 */
export const useKeyboardHeight = (focused: boolean): number | null => {
  const [height, setHeight] = useState<number | null>(null);

  useEffect(() => {
    const viewport = window.visualViewport;
    if (!focused || !viewport) return;
    let open = false;
    // iOS scrolls the page to bring the input into view, also after the
    // keyboard opens. The layout fits the visual viewport, so undo each scroll.
    const onScroll = (): void => {
      if (open && viewport.offsetTop > 0) window.scrollTo(0, 0);
    };
    const onResize = (): void => {
      // Against the page's height: iOS 27 shrinks innerHeight with the keyboard.
      open =
        viewport.scale === 1 &&
        viewport.height < document.documentElement.clientHeight;
      setHeight(open ? viewport.height : null);
      onScroll();
    };
    onResize();
    viewport.addEventListener("resize", onResize);
    viewport.addEventListener("scroll", onScroll);
    return (): void => {
      viewport.removeEventListener("resize", onResize);
      viewport.removeEventListener("scroll", onScroll);
      setHeight(null);
    };
  }, [focused]);

  return focused ? height : null;
};
