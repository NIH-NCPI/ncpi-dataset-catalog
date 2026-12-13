import { ROW_DIRECTION } from "@databiosphere/findable-ui/lib/components/Table/common/entities";
import { RowData, Table } from "@tanstack/react-table";

export interface Props<T extends RowData> {
  pageScroll: boolean;
  rowDirection: ROW_DIRECTION;
  table: Table<T>;
}
