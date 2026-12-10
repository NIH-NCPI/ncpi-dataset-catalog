import { SELECTOR } from "@databiosphere/findable-ui/lib/common/selectors";
import { GlobalStyles, Theme } from "@mui/material";
import { JSX } from "react";
import { LAYOUT_ID } from "../../../../../components/Layout/constants";
import { useKeyboardHeight } from "../../hooks/UseKeyboardHeight/hook";
import { Props } from "./types";

/**
 * Below the sm breakpoint, while the on-screen keyboard is open, sizes the layout
 * to the space above the keyboard and hides the Search/Research toggle and the footer.
 * @param props - Component props.
 * @param props.focused - Whether the Refine box has focus.
 * @returns Global styles while the keyboard is open, or null.
 */
export const KeyboardStyles = ({ focused }: Props): JSX.Element | null => {
  const keyboardHeight = useKeyboardHeight(focused);
  if (keyboardHeight === null) return null;
  return (
    <GlobalStyles
      styles={(theme: Theme) => ({
        [theme.breakpoints.down("sm")]: {
          [`#${LAYOUT_ID}`]: {
            height: keyboardHeight,
            minHeight: keyboardHeight,
          },
          [`#${LAYOUT_ID} .MuiDrawer-paper .MuiToggleButtonGroup-root`]: {
            display: "none",
          },
          [`#${SELECTOR.FOOTER}`]: { display: "none" },
        },
      })}
    />
  );
};
