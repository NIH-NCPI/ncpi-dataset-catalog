import { StyledMain as BaseStyledMain } from "@databiosphere/findable-ui/lib/components/Layout/components/Main/main.styles";
import {
  bpDownSm,
  bpUpSm,
} from "@databiosphere/findable-ui/lib/styles/common/mixins/breakpoints";
import styled from "@emotion/styled";
import { Container } from "@mui/material";

export const StyledMain = styled(BaseStyledMain)`
  overflow-x: auto; /* from sm up the view can be wider than the window, so the page scrolls sideways */
`;

export const StyledGrid = styled("div")`
  align-items: flex-start;
  contain: size; /* fills the main row without growing it, so the view scrolls inside the window */
  display: grid;
  height: 100%;
  overflow: auto;
  width: 100%;

  ${bpUpSm} {
    min-width: 1028px;
  }

  /* Below sm the study is one column at the screen's width, and the page scrolls. */
  ${bpDownSm} {
    contain: none;
    height: auto;
    overflow: visible;
  }
`;

export const StyledContainer = styled(Container)`
  && {
    display: grid;
    gap: 16px;
    grid-column: 1 / -1;
    grid-template-columns: minmax(660px, 1fr) minmax(304px, 0.46fr);
    padding: 24px;

    ${bpDownSm} {
      grid-template-columns: minmax(0, 1fr);
      padding: 16px;
    }
  }
`;
