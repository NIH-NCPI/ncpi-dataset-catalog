import { VIRTUALIZER_OPTIONS } from "@databiosphere/findable-ui/lib/components/Table/hooks/UseVirtualization/constants";
import { useVirtualization } from "@databiosphere/findable-ui/lib/components/Table/hooks/UseVirtualization/hook";
import { UseVirtualizationProps } from "@databiosphere/findable-ui/lib/components/Table/hooks/UseVirtualization/types";
import { observeScrollMargin } from "@databiosphere/findable-ui/lib/components/Table/hooks/UseVirtualization/utils";
import { RowData } from "@tanstack/react-table";
import { useWindowVirtualizer } from "@tanstack/react-virtual";
import { useLayoutEffect, useState } from "react";
import { Props } from "./types";

/**
 * Virtualizes the table's rows as findable-ui's `useVirtualization` does, but with
 * page scroll the rows always virtualize against the page. findable-ui falls back to
 * the table's own box where scroll-driven animations aren't supported; on the phone
 * Results tab that box has no height limit, so the fallback would render every row.
 * @param props - Hook options.
 * @param props.pageScroll - Whether the page scrolls rather than the table.
 * @param props.rowDirection - Row direction.
 * @param props.table - TanStack table instance.
 * @returns The rows to virtualize, a ref for the table container and the virtualizer.
 */
export const useTableVirtualization = <T extends RowData>({
  pageScroll,
  rowDirection,
  table,
}: Props<T>): UseVirtualizationProps<T> => {
  const boxVirtualization = useVirtualization({ rowDirection, table });
  const { rows, scrollElementRef } = boxVirtualization;
  const [scrollMargin, setScrollMargin] = useState(0);
  // The table container is unmounted while there are no rows.
  const hasRows = rows.length > 0;
  useLayoutEffect(
    () =>
      pageScroll
        ? observeScrollMargin(scrollElementRef.current, setScrollMargin)
        : undefined,
    [hasRows, pageScroll, scrollElementRef]
  );
  const windowVirtualizer = useWindowVirtualizer({
    count: rows.length,
    ...VIRTUALIZER_OPTIONS,
    enabled: pageScroll,
    scrollMargin,
  });
  if (!pageScroll) return boxVirtualization;
  return { ...boxVirtualization, virtualizer: windowVirtualizer };
};
