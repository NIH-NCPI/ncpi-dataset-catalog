import { bpUpSm } from "@databiosphere/findable-ui/lib/styles/common/mixins/breakpoints";
import styled from "@emotion/styled";
import { Tabs } from "@mui/material";
import { tabStyles } from "../Hero/components/Tabs/tabs.styles";

export const StyledTabs = styled(Tabs)`
  flex: none;
  margin: 16px 16px 0; /* the toggle above overlaps the next 16px */
  ${tabStyles}

  /* Two classes, to outrank MUI's display: flex whichever loads last. */
  ${bpUpSm} {
    &.MuiTabs-root {
      display: none;
    }
  }
`;
