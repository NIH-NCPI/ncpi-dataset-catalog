import { STACK_PROPS } from "@databiosphere/findable-ui/lib/styles/common/mui/stack";
import styled from "@emotion/styled";
import { Stack } from "@mui/material";

export const StyledStack = styled(Stack)`
  align-items: ${STACK_PROPS.ALIGN_ITEMS.CENTER};
  flex-wrap: ${STACK_PROPS.FLEX_WRAP.WRAP};
`;
