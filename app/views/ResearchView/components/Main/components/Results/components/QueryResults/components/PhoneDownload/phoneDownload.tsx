import { DownloadIcon } from "@databiosphere/findable-ui/lib/contracts/cc/icons/DownloadIcon/downloadIcon";
import { BUTTON_PRESETS } from "@databiosphere/findable-ui/lib/contracts/mui/Button/presets";
import { RowData } from "@tanstack/react-table";
import { JSX } from "react";
import { Props } from "../Table/types";
import { StyledButton } from "./phoneDownload.styles";

/**
 * Renders the "Download TSV" button for phones, where findable-ui's `TableDownload` hides.
 * @param props - Component props.
 * @param props.table - Table instance from TanStack Table.
 * @returns Download button.
 */
export const PhoneDownload = <T extends RowData>({
  table,
}: Props<T>): JSX.Element => {
  return (
    <StyledButton
      {...BUTTON_PRESETS.SECONDARY_OUTLINED}
      onClick={(): void => table.downloadData()}
      startIcon={<DownloadIcon />}
    >
      Download TSV
    </StyledButton>
  );
};
