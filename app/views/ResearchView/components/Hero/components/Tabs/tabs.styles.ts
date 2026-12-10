import { bpDownSm } from "@databiosphere/findable-ui/lib/styles/common/mixins/breakpoints";
import { css } from "@emotion/react";
import styled from "@emotion/styled";
import { Tabs } from "@mui/material";

/**
 * Tab styles shared with the phone tab bar.
 */
export const tabStyles = css`
  .MuiTabs-scroller {
    padding: 0;
  }

  .MuiTab-root {
    line-height: 32px;
    margin: 0;
  }
`;

export const StyledTabs = styled(Tabs)`
  flex: 1;
  padding: 0 24px;
  ${tabStyles}

  /* Phones use the phone tab bar in the conversation panel. Two classes, to
     outrank MUI's display: flex whichever loads last. */
  ${bpDownSm} {
    &.MuiTabs-root {
      display: none;
    }
  }
`;
