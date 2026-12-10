import { DRAWER_PROPS } from "@databiosphere/findable-ui/lib/styles/common/mui/drawer";
import { TEST_IDS } from "@databiosphere/findable-ui/lib/tests/testIds";
import { Form } from "@databiosphere/findable-ui/lib/views/ResearchView/assistant/components/Form/form";
import { Input } from "@databiosphere/findable-ui/lib/views/ResearchView/assistant/components/Input/input";
import { getPlaceholder } from "@databiosphere/findable-ui/lib/views/ResearchView/assistant/components/Input/utils";
import { ToggleButtonGroup } from "@databiosphere/findable-ui/lib/views/ResearchView/assistant/components/ToggleButtonGroup/toggleButtonGroup";
import { useChatState } from "@databiosphere/findable-ui/lib/views/ResearchView/state/hooks/UseChatState/hook";
import { JSX, useState } from "react";
import { PhoneTabs } from "../components/PhoneTabs/phoneTabs";
import { usePhoneTab } from "../phone/hooks/UsePhoneTab/hook";
import { StyledDrawer } from "./assistant.styles";
import { KeyboardStyles } from "./components/KeyboardStyles/keyboardStyles";
import { Messages } from "./components/Messages/messages";

/**
 * Renders the research assistant drawer, as findable-ui's `Assistant` does,
 * with phone tabs, a "See all" button and room for the on-screen keyboard.
 * @returns The assistant drawer.
 */
export const Assistant = (): JSX.Element => {
  const { state } = useChatState();
  const { activeTab } = usePhoneTab();
  const [focused, setFocused] = useState(false);
  return (
    <StyledDrawer
      activeTab={activeTab}
      data-testid={TEST_IDS.RESEARCH_PANEL}
      open
      variant={DRAWER_PROPS.VARIANT.PERSISTENT}
    >
      <KeyboardStyles focused={focused} />
      <ToggleButtonGroup />
      <PhoneTabs />
      <Form status={state.status}>
        <Messages state={state} />
        <Input
          disabled={state.status.loading}
          onBlur={(): void => setFocused(false)}
          onFocus={(): void => setFocused(true)}
          placeholder={getPlaceholder(state)}
        />
      </Form>
    </StyledDrawer>
  );
};
