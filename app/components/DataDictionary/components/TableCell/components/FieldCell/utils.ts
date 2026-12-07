import { STATUS_CHIP_PROPS } from "@databiosphere/findable-ui/lib/contracts/cc/StatusChip/constants";
import type { StatusChipProps } from "@databiosphere/findable-ui/lib/contracts/cc/StatusChip/types";
import type { Attribute } from "../../../../../../viewModelBuilders/dataDictionaryMapper/types";

/**
 * Builds string from the given attribute, for range and multivalued.
 * @param attribute - The attribute.
 * @returns The range string.
 */
export function buildRange(attribute: Attribute): string {
  const { multivalued, range } = attribute;
  if (!multivalued) return range;
  return `${range} (multivalued)`;
}

/**
 * Builds StatusChip props from the given attribute, for required.
 * @param attribute - The attribute.
 * @returns Props for the StatusChip component.
 */
export function buildRequired(attribute: Attribute): StatusChipProps {
  const isRequired = Boolean(attribute.required);
  return {
    color: isRequired
      ? STATUS_CHIP_PROPS.COLOR.ERROR
      : STATUS_CHIP_PROPS.COLOR.DEFAULT,
    label: isRequired ? "Required" : "Not Required",
  };
}
