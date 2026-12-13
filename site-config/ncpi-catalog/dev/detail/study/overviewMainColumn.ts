import { CollapsableSection } from "@databiosphere/findable-ui/lib/components/common/Section/components/CollapsableSection/collapsableSection";
import { Links } from "@databiosphere/findable-ui/lib/components/Links/links";
import { MarkdownRenderer } from "@databiosphere/findable-ui/lib/components/MarkdownRenderer/markdownRenderer";
import { ComponentConfig } from "@databiosphere/findable-ui/lib/config/entities";
import { Stack } from "@mui/material";
import { NCPICatalogStudy } from "../../../../../app/apis/catalog/ncpi-catalog/common/entities";
import * as V from "../../../../../app/viewModelBuilders/catalog/ncpi-catalog/common/viewModelBuilders";

export const mainColumn = [
  {
    children: [
      {
        component: MarkdownRenderer,
        viewBuilder: V.buildStudyDescription,
      } as ComponentConfig<typeof MarkdownRenderer, NCPICatalogStudy>,
    ],
    component: CollapsableSection,
    props: {
      collapsable: false,
      title: "Description",
    },
  } as ComponentConfig<typeof CollapsableSection, NCPICatalogStudy>,
  {
    children: [
      {
        children: [
          {
            component: Links,
            viewBuilder: V.buildStudyApplyingForAccess,
          } as ComponentConfig<typeof Links, NCPICatalogStudy>,
        ],
        component: Stack,
      } as ComponentConfig<typeof Stack, NCPICatalogStudy>,
    ],
    component: CollapsableSection,
    props: {
      collapsable: true,
      title: "Applying For Access",
    },
  } as ComponentConfig<typeof CollapsableSection, NCPICatalogStudy>,
];
