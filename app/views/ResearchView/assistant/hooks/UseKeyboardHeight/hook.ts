import { useEffect, useState } from "react";

/**
 * Returns the visual viewport's height while the input has focus and the
 * visual viewport, at normal zoom, is shorter than the window, as when an
 * on-screen keyboard is open.
 * @param focused - Whether the input has focus.
 * @returns The visual viewport's height in px, or null.
 */
export const useKeyboardHeight = (focused: boolean): number | null => {
  const [height, setHeight] = useState<number | null>(null);

  useEffect(() => {
    const viewport = window.visualViewport;
    if (!focused || !viewport) return;
    const onResize = (): void =>
      setHeight(
        viewport.scale === 1 && viewport.height < window.innerHeight
          ? viewport.height
          : null
      );
    onResize();
    viewport.addEventListener("resize", onResize);
    return (): void => {
      viewport.removeEventListener("resize", onResize);
      setHeight(null);
    };
  }, [focused]);

  return focused ? height : null;
};
