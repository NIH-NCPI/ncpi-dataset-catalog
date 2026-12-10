import { BUTTON_PROPS } from "@databiosphere/findable-ui/lib/contracts/mui/Button/constants";
import { JSX } from "react";
import { PHONE_TAB } from "../../../phone/constants";
import { usePhoneTab } from "../../../phone/hooks/UsePhoneTab/hook";
import { StyledButton } from "./seeAllButton.styles";
import { Props } from "./types";

/**
 * Renders the button that opens the Results tab, shown below the sm breakpoint.
 * @param props - Component props.
 * @param props.label - Button label.
 * @returns See all button.
 */
export const SeeAllButton = ({ label }: Props): JSX.Element => {
  const { onSelectTab } = usePhoneTab();
  return (
    <StyledButton
      color={BUTTON_PROPS.COLOR.PRIMARY}
      onClick={(): void => onSelectTab(PHONE_TAB.RESULTS)}
      variant={BUTTON_PROPS.VARIANT.OUTLINED}
    >
      {label}
    </StyledButton>
  );
};
