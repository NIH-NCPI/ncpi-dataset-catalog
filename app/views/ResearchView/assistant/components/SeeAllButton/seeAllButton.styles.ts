import { bpUpSm } from "@databiosphere/findable-ui/lib/styles/common/mixins/breakpoints";
import styled from "@emotion/styled";
import { Button } from "@mui/material";

export const StyledButton = styled(Button)`
  margin-top: 16px;
  text-transform: none;

  /* From sm up the results are beside the conversation. */
  ${bpUpSm} {
    display: none;
  }
`;
