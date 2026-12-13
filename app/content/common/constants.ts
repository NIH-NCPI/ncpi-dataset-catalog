import { Alert } from "@databiosphere/findable-ui/lib/components/common/Alert/alert";
import { Breadcrumbs } from "@databiosphere/findable-ui/lib/components/common/Breadcrumbs/breadcrumbs";
import { ANCHOR_TARGET } from "@databiosphere/findable-ui/lib/components/Links/common/entities";
import { AlertTitle, Divider } from "@mui/material";
import { Figure } from "../../components/common/Figure/figure";
import { Link } from "../../components/Layout/components/Content/components/Link/link";

export const CONTENT_FOLDER_NAME = "content";

export const MDX_COMPONENTS = {
  Alert: Alert,
  AlertTitle: AlertTitle,
  Breadcrumbs: Breadcrumbs,
  Figure,
  a: Link,
  hr: Divider,
};

export const MDX_SCOPE = { ANCHOR_TARGET };
