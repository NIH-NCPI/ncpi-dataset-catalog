import { VersionInfo } from "@databiosphere/findable-ui/lib/components/Layout/components/Footer/components/VersionInfo/versionInfo";
import { Link } from "@databiosphere/findable-ui/lib/components/Layout/components/Footer/footer.styles";
import { Logo } from "@databiosphere/findable-ui/lib/components/Layout/components/Header/components/Content/components/Logo/logo";
import { useLayoutHeight } from "@databiosphere/findable-ui/lib/components/Layout/hooks/UseLayoutHeight/hook";
import { PROPERTY } from "@databiosphere/findable-ui/lib/hooks/useHtmlStyle/constants";
import { Toolbar } from "@mui/material";
import { JSX } from "react";
import {
  APP_BAR_PROPS,
  COMPACT_CLASS_NAME,
  LINK_PROPS,
  LOGO_PROPS,
  POWERED_BY_CC_LINK_PROPS,
  POWERED_BY_CC_PROPS,
} from "./constants";
import { StyledAppBar, StyledLinks } from "./footer.styles";
import { Props } from "./types";

/**
 * Renders the footer.
 * @param props - Component props.
 * @param props.compact - Whether, below the sm breakpoint, the footer is a row of text links, without the logos and version tag, that wraps when the screen is too narrow.
 * @returns Footer.
 */
export const Footer = ({ compact }: Props): JSX.Element => {
  const { ref: footerRef } = useLayoutHeight(PROPERTY.FOOTER_HEIGHT);
  return (
    <StyledAppBar {...APP_BAR_PROPS} compact={compact} ref={footerRef}>
      <Toolbar variant="dense">
        <Logo {...LOGO_PROPS} className={COMPACT_CLASS_NAME.HIDE} />
        <StyledLinks compact={compact}>
          {LINK_PROPS.map((linkProps) => (
            <Link key={linkProps.label} {...linkProps} />
          ))}
          <VersionInfo className={COMPACT_CLASS_NAME.HIDE} />
          <Logo {...POWERED_BY_CC_PROPS} className={COMPACT_CLASS_NAME.HIDE} />
          <Link
            {...POWERED_BY_CC_LINK_PROPS}
            className={COMPACT_CLASS_NAME.SHOW}
          />
        </StyledLinks>
      </Toolbar>
    </StyledAppBar>
  );
};
