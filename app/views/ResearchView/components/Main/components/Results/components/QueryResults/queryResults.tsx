import { TYPOGRAPHY_PROPS } from "@databiosphere/findable-ui/lib/styles/common/mui/typography";
import { RowData, TableOptions } from "@tanstack/table-core";
import { JSX } from "react";
import { Filters } from "./components/Filters/filters";
import { Table } from "./components/Table/table";
import { useTable } from "./hooks/UseTable/hook";
import { StyledStack, StyledTitle } from "./queryResults.styles";
import { Props } from "./types";
import { getOptions } from "./utils";

/**
 * Component to render the results of a research query, displaying either studies or variables in a table format.
 * @param props - Component props.
 * @param props.message - The assistant message containing the response data.
 * @returns The rendered results component.
 */
export const QueryResults = ({ message }: Props): JSX.Element => {
  const { table } = useTable(getOptions(message) as TableOptions<RowData>);
  return (
    <StyledStack spacing={4} useFlexGap>
      <StyledTitle variant={TYPOGRAPHY_PROPS.VARIANT.HEADING_SMALL}>
        {message.response.totalStudies > 0 ? "Studies" : "Variables"}
      </StyledTitle>
      <Filters message={message} table={table} />
      <Table table={table} />
    </StyledStack>
  );
};
