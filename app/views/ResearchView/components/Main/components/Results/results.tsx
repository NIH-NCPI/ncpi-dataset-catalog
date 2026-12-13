import { SVG_ICON_PROPS } from "@databiosphere/findable-ui/lib/styles/common/mui/svgIcon";
import { TYPOGRAPHY_PROPS } from "@databiosphere/findable-ui/lib/styles/common/mui/typography";
import { Typography } from "@mui/material";
import { JSX } from "react";
import { NotFoundResults } from "./components/NotFoundResults/notFoundResults";
import { QueryResults } from "./components/QueryResults/queryResults";
import { Welcome } from "./components/Welcome/welcome";
import { StyledLoadingIcon, StyledRoundedPaper } from "./results.styles";
import { Props, STATUS } from "./types";
import { getResultsView } from "./utils";

/**
 * Selects the appropriate results view based on chat state.
 * @param props - Component props.
 * @param props.state - Chat state.
 * @returns The selected view component.
 */
export const Results = ({ state }: Pick<Props, "state">): JSX.Element => {
  const view = getResultsView(state);

  switch (view.status) {
    case STATUS.LOADING:
      return <StyledLoadingIcon fontSize={SVG_ICON_PROPS.FONT_SIZE.MEDIUM} />;
    case STATUS.READY:
      return <Welcome message={view.message} />;
    case STATUS.COMPLETE:
      return <QueryResults message={view.message} />;
    case STATUS.ERROR:
      return (
        <StyledRoundedPaper elevation={0}>
          <Typography variant={TYPOGRAPHY_PROPS.VARIANT.BODY_400}>
            The request failed: {view.message.error}
          </Typography>
        </StyledRoundedPaper>
      );
    case STATUS.NOT_FOUND:
      if (view.message) {
        return <NotFoundResults message={view.message} />;
      }
      return (
        <StyledRoundedPaper elevation={0}>
          <Typography variant={TYPOGRAPHY_PROPS.VARIANT.BODY_400}>
            No results found.
          </Typography>
        </StyledRoundedPaper>
      );
  }
};
