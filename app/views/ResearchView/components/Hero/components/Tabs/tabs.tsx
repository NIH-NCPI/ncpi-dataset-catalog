import { Tab } from "@mui/material";
import { JSX } from "react";
import { RESEARCH_TYPE } from "../../../../artifact/types";
import { useCount } from "./hooks/UseCount/hook";
import { StyledTabs } from "./tabs.styles";
import { Props } from "./types";
import { renderTabLabel } from "./utils";

/**
 * Renders research view tabs.
 * @param props - Props.
 * @param props.researchType - Research type.
 * @returns Research view tabs.
 */
export const Tabs = ({ researchType }: Props): JSX.Element => {
  const { count } = useCount();

  return (
    <StyledTabs value={researchType}>
      <Tab
        label={renderTabLabel("Results", count)}
        value={RESEARCH_TYPE.RESULTS}
      />
    </StyledTabs>
  );
};
