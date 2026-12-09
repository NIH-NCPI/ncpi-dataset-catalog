import { parseContentRows } from "./tsvParser";

const FIELD = {
  ACTIVE: "Active",
  COUNT: "Count",
  NAME: "Name",
  NOTE: "Note",
  TAGS: "Tags",
};

const FIELD_TYPE = {
  ACTIVE: "boolean",
  COUNT: "number",
  NAME: "string",
  TAGS: "array",
};

const CONTENT = Buffer.from(
  [
    "Name\tCount\tTags\tActive\tNote",
    " Study A \t1,234\ta, b,\tTRUE\t raw ",
    "Study B\t\t\tfalse\t",
  ].join("\n")
);

describe("parseContentRows", () => {
  it("returns one object per data row, keyed by header and cast by field type", async () => {
    const rows = await parseContentRows<Record<string, unknown>>(
      CONTENT,
      "\t",
      FIELD,
      FIELD_TYPE
    );
    expect(Object.keys(rows[0])).toEqual([
      "Name",
      "Count",
      "Tags",
      "Active",
      "Note",
    ]);
    expect(rows).toEqual([
      {
        Active: true,
        Count: 1234,
        Name: "Study A",
        Note: " raw ",
        Tags: ["a", "b"],
      },
      {
        Active: false,
        Count: 0,
        Name: "Study B",
        Note: "",
        Tags: [],
      },
    ]);
  });
});
