import {
  bpDownSm,
  bpUpSm,
} from "@databiosphere/findable-ui/lib/styles/common/mixins/breakpoints";
import { css } from "@emotion/react";
import styled from "@emotion/styled";
import { Grid } from "@mui/material";
import { PHONE_TAB } from "../phone/constants";
import { PhoneTab } from "../phone/types";

interface Props {
  activeTab: PhoneTab;
}

export const StyledGrid = styled(Grid, {
  shouldForwardProp: (prop) => prop !== "activeTab",
})<Props>`
  align-content: flex-start;
  contain: size; /* fills the main row without growing it, so long results scroll inside the window */
  display: grid;
  flex: 1;
  gap: 0;
  grid-template-rows: auto 1fr;
  height: 100%;
  overflow: hidden;

  ${bpUpSm} {
    min-width: 868px;
  }

  form {
    align-content: flex-start;
    box-sizing: border-box;
    grid-row: 2; /* the 1fr row, also when the tabs above are hidden on a phone */
    height: unset;
    margin: 24px;
    min-width: 0;
    overflow: hidden;
  }

  ${bpDownSm} {
    form {
      margin: 16px;
    }

    /* On the Conversation tab the conversation fills the page. On the Results
       tab the results grow with the table, so the page scrolls as one and the
       tabs, heading and filters scroll away. */
    ${({ activeTab }) =>
      activeTab === PHONE_TAB.CONVERSATION
        ? css`
            display: none;
          `
        : css`
            contain: none;
            height: auto;
          `}
  }
`;
