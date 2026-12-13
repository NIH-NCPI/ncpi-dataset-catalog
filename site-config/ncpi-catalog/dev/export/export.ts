import { BackPageHero } from "@databiosphere/findable-ui/lib/components/Layout/components/BackPage/components/BackPageHero/backPageHero";
import {
  ComponentConfig,
  ExportConfig,
} from "@databiosphere/findable-ui/lib/config/entities";

export const exportConfig: ExportConfig = {
  exportMethods: [],
  staticLoad: true,
  tabs: [
    {
      label: "Choose Export Method",
      mainColumn: [],
      route: "/export",
      sideColumn: [],
    },
  ],
  top: [
    {
      component: BackPageHero,
      props: {
        title: "Choose Export Method",
      },
    } as ComponentConfig<typeof BackPageHero>,
  ],
};
