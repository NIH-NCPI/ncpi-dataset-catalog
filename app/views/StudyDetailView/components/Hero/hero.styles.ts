import { Title } from "@databiosphere/findable-ui/lib/components/common/Title/title";
import { bpDownSm } from "@databiosphere/findable-ui/lib/styles/common/mixins/breakpoints";
import { STACK_PROPS } from "@databiosphere/findable-ui/lib/styles/common/mui/stack";
import styled from "@emotion/styled";
import { Stack, Tabs } from "@mui/material";
import { RequestAccess } from "../../../../components/RequestAccess/requestAccess";

export const StyledGrid = styled.div`
  align-items: flex-start;
  display: grid;
  gap: 64px;
  grid-column: 1 / -1;
  grid-template-columns: 1fr 1fr;

  ${bpDownSm} {
    gap: 16px;
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const StyledRequestAccess = styled(RequestAccess)`
  align-self: flex-start;
  justify-self: flex-end;

  ${bpDownSm} {
    justify-self: flex-start;
  }
`;

export const StyledStack = styled(Stack)`
  align-items: ${STACK_PROPS.ALIGN_ITEMS.FLEX_START};
`;

export const StyledTitle = styled(Title)`
  && {
    font-size: 20px;
    letter-spacing: normal;
    line-height: 28px;
    padding: 4px 0;
  }
`;

export const StyledTabs = styled(Tabs)`
  grid-column: 1 / -1;

  .MuiTabs-scroller {
    padding: 0;
  }
`;
