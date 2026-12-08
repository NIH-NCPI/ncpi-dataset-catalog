import { STATUS_CHIP_PROPS } from "@databiosphere/findable-ui/lib/contracts/cc/StatusChip/constants";
import type { Attribute } from "../../../../../../viewModelBuilders/dataDictionaryMapper/types";
import { buildRequired } from "./utils";

const ATTRIBUTE: Attribute = {
  description: "Data platform.",
  multivalued: true,
  name: "platform",
  range: "string",
  required: true,
  source: {},
  title: "Platform",
};

describe("buildRequired", () => {
  it("returns an error status chip labelled Required for a required attribute", () => {
    expect(buildRequired(ATTRIBUTE)).toEqual({
      color: STATUS_CHIP_PROPS.COLOR.ERROR,
      label: "Required",
    });
  });

  it("returns a default status chip labelled Not Required for an optional attribute", () => {
    expect(buildRequired({ ...ATTRIBUTE, required: false })).toEqual({
      color: STATUS_CHIP_PROPS.COLOR.DEFAULT,
      label: "Not Required",
    });
  });
});
