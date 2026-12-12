import { ROW_DIRECTION } from "@databiosphere/findable-ui/lib/components/Table/common/entities";
import { getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { renderHook } from "@testing-library/react";
import { useTableVirtualization } from "./hook";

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
  // jsdom has no CSS.supports, so findable-ui's page scroll check fails here,
  // as it does in browsers without scroll-driven animations.
  it("virtualizes against the page with page scroll, even where findable-ui would fall back", () => {
    const { rows, virtualizer } = renderVirtualization(true);
    expect(rows).toHaveLength(2);
    expect(virtualizer.options.getScrollElement()).toBe(window);
  });

  it("virtualizes against the table's own box without page scroll", () => {
    const { virtualizer } = renderVirtualization(false);
    // renderHook mounts no table container, so the box has no element yet.
    expect(virtualizer.options.getScrollElement()).toBeNull();
  });
});
