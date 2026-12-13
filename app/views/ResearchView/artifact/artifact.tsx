import { Form } from "@databiosphere/findable-ui/lib/views/ResearchView/assistant/components/Form/form";
import { useChatState } from "@databiosphere/findable-ui/lib/views/ResearchView/state/hooks/UseChatState/hook";
import { JSX } from "react";
import { Tabs } from "../components/Hero/components/Tabs/tabs";
import { usePhoneTab } from "../phone/hooks/UsePhoneTab/hook";
import { StyledGrid } from "./artifact.styles";
import { ArtifactSelector } from "./selector/artifactSelector";
import { Props } from "./types";

/**
 * Renders the artifact panel with tabs and content selector.
 * @param props - Component props.
 * @param props.researchType - Research type ("plan" or "results").
 * @returns Artifact component.
 */
export const Artifact = ({ researchType }: Props): JSX.Element => {
  const { state } = useChatState();
  const { activeTab } = usePhoneTab();
  return (
    <StyledGrid activeTab={activeTab}>
      <Tabs researchType={researchType} />
      <Form status={state.status}>
        <ArtifactSelector researchType={researchType} state={state} />
      </Form>
    </StyledGrid>
  );
};
