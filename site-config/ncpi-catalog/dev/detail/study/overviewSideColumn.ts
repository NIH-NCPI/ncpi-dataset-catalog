import { KeyValuePairs } from "@databiosphere/findable-ui/lib/components/common/KeyValuePairs/keyValuePairs";
import { GridPaperSection } from "@databiosphere/findable-ui/lib/components/common/Section/section.styles";
import { Links } from "@databiosphere/findable-ui/lib/components/Links/links";
import { Details } from "@databiosphere/findable-ui/lib/components/Project/components/Details/details";
import { ComponentConfig } from "@databiosphere/findable-ui/lib/config/entities";
import { NCPICatalogStudy } from "../../../../../app/apis/catalog/ncpi-catalog/common/entities";
import * as V from "../../../../../app/viewModelBuilders/catalog/ncpi-catalog/common/viewModelBuilders";

export const sideColumn = [
  {
    children: [
      {
        component: KeyValuePairs,
        viewBuilder: V.buildStudyDetails,
      } as ComponentConfig<typeof KeyValuePairs, NCPICatalogStudy>,
    ],
    component: GridPaperSection,
  } as ComponentConfig<typeof GridPaperSection>,
  {
    children: [
      {
        component: Links,
        viewBuilder: V.buildPlatformLinks,
      } as ComponentConfig<typeof Links, NCPICatalogStudy>,
    ],
    component: GridPaperSection,
  } as ComponentConfig<typeof GridPaperSection>,
  {
    component: Details,
    viewBuilder: V.buildStudySummary,
  } as ComponentConfig<typeof Details, NCPICatalogStudy>,
];
