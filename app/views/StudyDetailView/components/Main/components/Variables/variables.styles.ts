import { bpDownSm } from "@databiosphere/findable-ui/lib/styles/common/mixins/breakpoints";
import styled from "@emotion/styled";

export const StyledVariables = styled.div`
  /* Below sm the papers drop their side borders to run edge to edge, so the
     block spans the view's 16px side padding. */
  ${bpDownSm} {
    margin: 0 -16px;
  }
`;
