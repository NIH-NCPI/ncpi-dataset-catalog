import { ComponentConfig } from "@databiosphere/findable-ui/lib/config/entities";
import { NCPICatalogStudy } from "../../../../../app/apis/catalog/ncpi-catalog/common/entities";
import { Publications } from "../../../../../app/components/Detail/components/Publications/publications";
import * as V from "../../../../../app/viewModelBuilders/catalog/ncpi-catalog/common/viewModelBuilders";

export const publicationsMainColumn = [
  {
    component: Publications,
    viewBuilder: V.buildPublications,
  } as ComponentConfig<typeof Publications, NCPICatalogStudy>,
];
