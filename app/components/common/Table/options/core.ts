import { ROW_DISCLOSURE } from "@databiosphere/findable-ui/lib/components/Table/features/RowDisclosure/constants";
import { ROW_PREVIEW } from "@databiosphere/findable-ui/lib/components/Table/features/RowPreview/constants";
import { TABLE_DOWNLOAD } from "@databiosphere/findable-ui/lib/components/Table/features/TableDownload/constants";
import { CoreOptions, getCoreRowModel, RowData } from "@tanstack/react-table";

export const CORE_OPTIONS: Pick<
  CoreOptions<RowData>,
  "_features" | "getCoreRowModel"
> = {
  _features: [ROW_DISCLOSURE, ROW_PREVIEW, TABLE_DOWNLOAD],
  getCoreRowModel: getCoreRowModel(),
};
