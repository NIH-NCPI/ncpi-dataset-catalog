import {
  AppBar,
  Links,
} from "@databiosphere/findable-ui/lib/components/Layout/components/Footer/footer.styles";
import { bpDownSm } from "@databiosphere/findable-ui/lib/styles/common/mixins/breakpoints";
import { css } from "@emotion/react";
import styled from "@emotion/styled";
import { COMPACT_CLASS_NAME } from "./constants";

interface CompactProps {
  compact: boolean;
}

const shouldForwardProp = (prop: string): boolean => prop !== "compact";

export const StyledAppBar = styled(AppBar, { shouldForwardProp })<CompactProps>`
  .${COMPACT_CLASS_NAME.SHOW} {
    display: none;
  }

  ${bpDownSm} {
    ${({ compact }) =>
      compact &&
      css`
        padding: 8px 0;

        .MuiToolbar-root {
          align-items: center;
          flex-direction: row;
        }

        .${COMPACT_CLASS_NAME.HIDE} {
          display: none;
        }

        .${COMPACT_CLASS_NAME.SHOW} {
          display: flex;
          margin-left: auto;
        }
      `}
  }
`;

export const StyledLinks = styled(Links, { shouldForwardProp })<CompactProps>`
  ${bpDownSm} {
    ${({ compact }) =>
      compact &&
      css`
        flex: 1;
        flex-direction: row;
        flex-wrap: wrap; /* below about 375px the links don't fit on one line */
        gap: 4px 12px;

        a {
          white-space: nowrap;
        }
      `}
  }
`;
