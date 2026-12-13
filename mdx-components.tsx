import { Alert } from "@databiosphere/findable-ui/lib/components/common/Alert/alert";
import { Banner } from "@databiosphere/findable-ui/lib/components/common/Banner/banner";
import { TagWarning } from "@databiosphere/findable-ui/lib/components/common/Tag/tag.styles";
import { AlertTitle } from "@mui/material";
import { MDXComponents } from "mdx/types";
import { HelpIconButton } from "./app/components/Layout/components/Content/components/HelpIconButton/helpIconButton";
import { Link } from "./app/components/Layout/components/Content/components/Link/link";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...components,
    Alert: Alert,
    AlertTitle: AlertTitle,
    Banner: Banner,
    HelpIconButton: HelpIconButton,
    TagWarning: TagWarning,
    a: Link,
  };
}
