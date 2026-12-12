import { StyledMain as BaseStyledMain } from "@databiosphere/findable-ui/lib/components/Layout/components/Main/main.styles";
import {
  bpDownSm,
  bpUpSm,
} from "@databiosphere/findable-ui/lib/styles/common/mixins/breakpoints";
import styled from "@emotion/styled";

export const StyledMain = styled(BaseStyledMain)`
  ${bpUpSm} {
    overflow-x: auto;
  }

  /* Phones show the conversation and the results one at a time, at full width. */
  ${bpDownSm} {
    align-items: stretch;
    flex-direction: column;
    min-width: 0;
    overflow: hidden;
  }
`;
