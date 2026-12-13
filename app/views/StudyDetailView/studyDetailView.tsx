import {
  BREAKPOINT_FN_NAME,
  useBreakpointHelper,
} from "@databiosphere/findable-ui/lib/hooks/useBreakpointHelper";
import { ResearchView } from "@databiosphere/findable-ui/lib/views/ResearchView/researchView";
import { useChatState } from "@databiosphere/findable-ui/lib/views/ResearchView/state/hooks/UseChatState/hook";
import Router from "next/router";
import { JSX, useEffect } from "react";
import { ROUTES } from "../../../routes/constants";
import { Hero } from "./components/Hero/hero";
import { Main } from "./components/Main/main";
import { Side } from "./components/Side/side";
import { StyledContainer, StyledGrid } from "./studyDetailView.styles";
import { Props } from "./types";

/**
 * Renders the study detail view, beside the research assistant from the sm
 * breakpoint up. Below sm the study fills the screen and the hero's back arrow
 * returns to the results.
 * @param props - Props.
 * @returns Study detail view.
 */
export const StudyDetailView = (props: Props): JSX.Element => {
  const { state } = useChatState();
  const bpDownSm = useBreakpointHelper(BREAKPOINT_FN_NAME.DOWN, "sm");

  const { study } = props;

  useEffect(() => {
    // Any new request in the chat will trigger a navigation to the research studies page,
    // where the user can view the results of their query.
    if (!state.status.loading) return;
    Router.push(ROUTES.RESEARCH_STUDIES);
  }, [state.status.loading]);

  const view = (
    <StyledGrid>
      <StyledContainer maxWidth={false}>
        <Hero {...props} />
        <Main study={study} subpath={props.subpath} />
        <Side study={study} subpath={props.subpath} />
      </StyledContainer>
    </StyledGrid>
  );

  if (bpDownSm) return view;

  return <ResearchView>{view}</ResearchView>;
};
