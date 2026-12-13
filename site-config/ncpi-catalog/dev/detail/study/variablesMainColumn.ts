import { ComponentConfig } from "@databiosphere/findable-ui/lib/config/entities";
import { NCPICatalogStudy } from "../../../../../app/apis/catalog/ncpi-catalog/common/entities";
import { Variables } from "../../../../../app/components/Detail/components/Variables/variables";
import * as V from "../../../../../app/viewModelBuilders/catalog/ncpi-catalog/common/viewModelBuilders";

export const variablesMainColumn = [
  {
    component: Variables,
    viewBuilder: V.buildVariables,
  } as ComponentConfig<typeof Variables, NCPICatalogStudy>,
];
