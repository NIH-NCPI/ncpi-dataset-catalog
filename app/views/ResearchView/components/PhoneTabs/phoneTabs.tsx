import { Tab } from "@mui/material";
import { JSX } from "react";
import { PHONE_TAB } from "../../phone/constants";
import { usePhoneTab } from "../../phone/hooks/UsePhoneTab/hook";
import { PhoneTab } from "../../phone/types";
import { useCount } from "../Hero/components/Tabs/hooks/UseCount/hook";
import { renderTabLabel } from "../Hero/components/Tabs/utils";
import { StyledTabs } from "./phoneTabs.styles";

/**
 * Renders the Conversation and Results tabs shown below the sm breakpoint.
 * @returns Phone tabs.
 */
export const PhoneTabs = (): JSX.Element => {
  const { count } = useCount();
  const { activeTab, onSelectTab } = usePhoneTab();
  return (
    <StyledTabs
      onChange={(_, tab: PhoneTab): void => onSelectTab(tab)}
      value={activeTab}
    >
      <Tab label="Conversation" value={PHONE_TAB.CONVERSATION} />
      <Tab label={renderTabLabel("Results", count)} value={PHONE_TAB.RESULTS} />
    </StyledTabs>
  );
};
