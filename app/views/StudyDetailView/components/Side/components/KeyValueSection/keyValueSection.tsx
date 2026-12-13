import { KeyElType } from "@databiosphere/findable-ui/lib/components/common/KeyValuePairs/components/KeyElType/keyElType";
import { ValueElType } from "@databiosphere/findable-ui/lib/components/common/KeyValuePairs/components/ValueElType/valueElType";
import { KeyValuePairs } from "@databiosphere/findable-ui/lib/components/common/KeyValuePairs/keyValuePairs";
import { Fragment, JSX } from "react";
import { SectionTitle } from "../../../../../EntityView/ui/SectionTitle/sectionTitle";
import { StyledSection } from "./keyValueSection.styles";
import { Props } from "./type";

/**
 * Renders a key-value section.
 * @param props - Props.
 * @param props.title - Section title.
 * @returns Key-value section.
 */
export const KeyValueSection = ({ title, ...props }: Props): JSX.Element => {
  return (
    <StyledSection>
      <SectionTitle>{title}</SectionTitle>
      <KeyValuePairs
        KeyElType={KeyElType}
        KeyValuesElType={Fragment}
        ValueElType={ValueElType}
        {...props}
      />
    </StyledSection>
  );
};
