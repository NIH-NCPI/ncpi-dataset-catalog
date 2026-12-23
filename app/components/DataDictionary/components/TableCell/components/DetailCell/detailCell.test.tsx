import { CellContext, Row, Table } from "@tanstack/react-table";
import { render, screen } from "@testing-library/react";
import { JSX } from "react";
import { Attribute } from "../../../../../../viewModelBuilders/dataDictionaryMapper/types";
import { DetailCell } from "./detailCell";

// findable-ui's markdown renderer loads ESM-only packages Jest can't run.
jest.mock(
  "@databiosphere/findable-ui/lib/components/Table/components/TableCell/components/MarkdownCell/markdownCell",
  () => ({
    MarkdownCell: ({
      className,
      getValue,
    }: {
      className?: string;
      getValue: () => string;
    }): JSX.Element => <p className={className}>{getValue()}</p>,
  })
);

const ATTRIBUTE: Attribute = {
  description: "Cloud-based data platform.",
  example: "AnVIL",
  multivalued: true,
  name: "platform",
  range: "string",
  required: true,
  source: { children: "NCPI" },
  title: "Platform",
  values: "AnVIL, BDC, CRDC, or KFDRC",
};

/**
 * Returns the class of the collapse that holds the field's allowed values.
 * @returns Collapse class name.
 */
function getAllowedValuesCollapseClass(): string {
  const collapse = screen
    .getByText("Allowed Values")
    .closest(".MuiCollapse-root");
  if (!collapse) throw new Error("Allowed Values is not inside a Collapse");
  return collapse.className;
}

/**
 * Renders the detail cell for a row with the given expanded and disclosed states.
 * @param isExpanded - Whether the row is expanded.
 * @param isDisclosed - Whether the row's card is open.
 */
function renderDetailCell(isExpanded: boolean, isDisclosed: boolean): void {
  const row = {
    getIsDisclosed: () => isDisclosed,
    getIsExpanded: () => isExpanded,
    original: ATTRIBUTE,
  } as unknown as Row<Attribute>;
  const context = {
    row,
    table: {} as Table<Attribute>,
  } as CellContext<Attribute, unknown>;
  render(<DetailCell {...context} />);
}

describe("DetailCell", () => {
  it("opens the details when the card is disclosed", () => {
    renderDetailCell(false, true);
    expect(getAllowedValuesCollapseClass()).toContain("MuiCollapse-entered");
  });

  it("opens the details when the row is expanded", () => {
    renderDetailCell(true, false);
    expect(getAllowedValuesCollapseClass()).toContain("MuiCollapse-entered");
  });

  it("hides the details when the row is neither expanded nor disclosed", () => {
    renderDetailCell(false, false);
    expect(getAllowedValuesCollapseClass()).toContain("MuiCollapse-hidden");
  });
});
