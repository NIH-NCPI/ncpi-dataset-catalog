import { bpDownSm } from "@databiosphere/findable-ui/lib/styles/common/mixins/breakpoints";
import { StyledDrawer as BaseStyledDrawer } from "@databiosphere/findable-ui/lib/views/ResearchView/assistant/components/Drawer/drawer.styles";
import { css } from "@emotion/react";
import styled from "@emotion/styled";
import { PHONE_TAB } from "../phone/constants";
import { PhoneTab } from "../phone/types";

interface DrawerProps {
  activeTab: PhoneTab;
}

export const StyledDrawer = styled(BaseStyledDrawer, {
  shouldForwardProp: (prop) => prop !== "activeTab",
})<DrawerProps>`
  ${bpDownSm} {
    width: 100%;

    > .MuiPaper-root {
      border-right: none;
    }

    /* The Refine box: its send button beside the text, to leave the conversation more height. */
    form .MuiPaper-root {
      align-items: flex-end;
      flex-direction: row;

      .MuiInputBase-root {
        padding: 12px 0 12px 16px;
      }
    }

    /* On the Results tab only the toggle and the tabs show. */
    ${({ activeTab }) =>
      activeTab === PHONE_TAB.RESULTS &&
      css`
        contain: none;
        flex: none;
        height: auto;

        > .MuiPaper-root > form {
          display: none;
        }
      `}
  }
`;
