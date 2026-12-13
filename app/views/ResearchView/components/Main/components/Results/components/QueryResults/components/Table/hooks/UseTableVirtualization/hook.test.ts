import { ROW_DIRECTION } from "@databiosphere/findable-ui/lib/components/Table/common/entities";
import { getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { useWindowVirtualizer } from "@tanstack/react-virtual";
import { renderHook } from "@testing-library/react";
import { useTableVirtualization } from "./hook";

const SCROLL_MARGIN = 240;

// The table body's offset from the top of the page, as findable-ui observes it.
jest.mock(
  "@databiosphere/findable-ui/lib/components/Table/hooks/UseVirtualization/utils",
  () => ({
    ...jest.requireActual(
      "@databiosphere/findable-ui/lib/components/Table/hooks/UseVirtualization/utils"
    ),
    observeScrollMargin: jest.fn(
      (_element: unknown, setScrollMargin: (margin: number) => void) => {
        setScrollMargin(SCROLL_MARGIN);
        return undefined;
      }
    ),
  })
);

jest.mock("@tanstack/react-virtual", () => {
  const actual = jest.requireActual("@tanstack/react-virtual");
  return {
    ...actual,
    useWindowVirtualizer: jest.fn(actual.useWindowVirtualizer),
  };
});

const mockUseWindowVirtualizer = useWindowVirtualizer as jest.Mock;

/**
 * Returns whether any window virtualizer was built enabled.
 * @returns True if one was enabled.
 */
function isWindowVirtualizerEnabled(): boolean {
  return mockUseWindowVirtualizer.mock.calls.some(
    ([options]) => options.enabled !== false
  );
}

interface Row {
  name: string;
}

const DATA: Row[] = [{ name: "a" }, { name: "b" }];

/**
 * Renders the hook over a two-row table.
 * @param pageScroll - Whether the page scrolls rather than the table.
 * @returns The hook's result.
 */
function renderVirtualization(
  pageScroll: boolean
): ReturnType<typeof useTableVirtualization<Row>> {
  const { result } = renderHook(() => {
    const table = useReactTable({
      columns: [{ accessorKey: "name" }],
      data: DATA,
      getCoreRowModel: getCoreRowModel(),
    });
    return useTableVirtualization({
      pageScroll,
      rowDirection: ROW_DIRECTION.VERTICAL,
      table,
    });
  });
  return result.current;
}

describe("useTableVirtualization", () => {
  beforeEach(() => {
    mockUseWindowVirtualizer.mockClear();
  });

  // jsdom has no CSS.supports, so findable-ui's page scroll check fails here,
  // as it does in browsers without scroll-driven animations.
  it("virtualizes against the page with page scroll, even where findable-ui would fall back", () => {
    const { rows, virtualizer } = renderVirtualization(true);
    expect(rows).toHaveLength(2);
    expect(virtualizer.options.getScrollElement()).toBe(window);
  });

  it("starts the rows at the table body's offset from the top of the page", () => {
    const { virtualizer } = renderVirtualization(true);
    expect(virtualizer.options.scrollMargin).toBe(SCROLL_MARGIN);
  });

  it("virtualizes against the table's own box without page scroll", () => {
    const { virtualizer } = renderVirtualization(false);
    // renderHook mounts no table container, so the box has no element yet.
    expect(virtualizer.options.getScrollElement()).toBeNull();
  });

  it("leaves the window virtualizer off without page scroll", () => {
    renderVirtualization(false);
    expect(isWindowVirtualizerEnabled()).toBe(false);
  });
});
