import { CodeCell } from "@databiosphere/findable-ui/lib/components/Table/components/TableCell/components/CodeCell/codeCell";
import { MarkdownCell } from "@databiosphere/findable-ui/lib/components/Table/components/TableCell/components/MarkdownCell/markdownCell";
import { RankedCell } from "@databiosphere/findable-ui/lib/components/Table/components/TableCell/components/RankedCell/rankedCell";
import { StatusChip } from "@databiosphere/findable-ui/lib/contracts/cc/StatusChip/statusChip";
import { TYPOGRAPHY_PROPS } from "@databiosphere/findable-ui/lib/styles/common/mui/typography";
import { Grid, Typography } from "@mui/material";
import type { CellContext } from "@tanstack/react-table";
import type { JSX } from "react";
import { COLUMN_IDENTIFIERS } from "../../../../../../viewModelBuilders/dataDictionaryMapper/columnIds";
import type { Attribute } from "../../../../../../viewModelBuilders/dataDictionaryMapper/types";
import { getPartialCellContext } from "../utils";
import { GRID_PROPS } from "./constants";
import { StyledGrid } from "./fieldCell.styles";
import { buildRange, buildRequired } from "./utils";

export const FieldCell = ({
  row,
  table,
}: CellContext<Attribute, unknown>): JSX.Element => {
  return (
    <StyledGrid>
      <Typography component="div" variant={TYPOGRAPHY_PROPS.VARIANT.BODY_500}>
        <RankedCell
          {...getPartialCellContext(
            row.original.title,
            COLUMN_IDENTIFIERS.TITLE
          )}
          row={row}
          table={table}
        />
      </Typography>
      <Grid {...GRID_PROPS}>
        <CodeCell
          {...getPartialCellContext(
            <MarkdownCell
              {...getPartialCellContext(
                row.original.name,
                COLUMN_IDENTIFIERS.NAME
              )}
              row={row}
              table={table}
            />
          )}
        />
      </Grid>
      {row.original.required && <StatusChip {...buildRequired(row.original)} />}
      <div>{buildRange(row.original)}</div>
    </StyledGrid>
  );
};
