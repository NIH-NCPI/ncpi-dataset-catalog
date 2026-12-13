import { Link } from "@databiosphere/findable-ui/lib/components/Links/components/Link/link";
import { BasicCell } from "@databiosphere/findable-ui/lib/components/Table/components/TableCell/components/BasicCell/basicCell";
import { NTagCell } from "@databiosphere/findable-ui/lib/components/Table/components/TableCell/components/NTagCell/nTagCell";
import {
  ComponentConfig,
  EntityConfig,
  ListConfig,
  SORT_DIRECTION,
} from "@databiosphere/findable-ui/lib/config/entities";
import { EXPLORE_MODE } from "@databiosphere/findable-ui/lib/hooks/useExploreMode/types";
import { NCPICatalogPlatform } from "../../../../app/apis/catalog/ncpi-catalog/common/entities";
import {
  getPlatformId,
  NCPIPlatformInputMapper,
} from "../../../../app/apis/catalog/ncpi-catalog/common/utils";
import { ConsentCodesCell } from "../../../../app/components/Index/components/ConsentCodesCell/consentCodesCell";
import * as V from "../../../../app/viewModelBuilders/catalog/ncpi-catalog/common/viewModelBuilders";
import {
  NCPI_CATALOG_CATEGORY_KEY,
  NCPI_CATALOG_CATEGORY_LABEL,
} from "../../category";

/**
 * Entity config object responsible for config related to the /platforms route.
 */
export const platformsEntityConfig: EntityConfig<NCPICatalogPlatform> = {
  detail: {
    detailOverviews: [],
    staticLoad: true,
    tabs: [],
    top: [],
  },
  entityMapper: NCPIPlatformInputMapper,
  exploreMode: EXPLORE_MODE.CS_FETCH_CS_FILTERING,
  getId: getPlatformId,
  label: "Platforms",
  list: {
    columns: [
      {
        componentConfig: {
          component: BasicCell,
          viewBuilder: V.buildPlatform,
        } as ComponentConfig<typeof BasicCell>,
        header: NCPI_CATALOG_CATEGORY_LABEL.PLATFORM,
        id: NCPI_CATALOG_CATEGORY_KEY.PLATFORM,
        meta: { columnPinned: true },
        width: { max: "1fr", min: "100px" },
      },
      {
        componentConfig: {
          component: Link,
          viewBuilder: V.buildToStudies,
        } as ComponentConfig<typeof Link>,
        enableSorting: false,
        header: "Studies",
        id: NCPI_CATALOG_CATEGORY_KEY.TITLE,
        width: { max: "1fr", min: "124px" },
      },
      {
        componentConfig: {
          component: NTagCell,
          viewBuilder: V.buildDbGapIds,
        } as ComponentConfig<typeof NTagCell>,
        enableHiding: false,
        header: NCPI_CATALOG_CATEGORY_LABEL.DB_GAP_ID,
        id: NCPI_CATALOG_CATEGORY_KEY.DB_GAP_ID,
        width: { max: "1.24fr", min: "124px" },
      },
      {
        componentConfig: {
          component: NTagCell,
          viewBuilder: V.buildFocusDiseases,
        } as ComponentConfig<typeof NTagCell>,
        header: NCPI_CATALOG_CATEGORY_LABEL.FOCUS,
        id: NCPI_CATALOG_CATEGORY_KEY.FOCUS,
        width: { max: "1.6fr", min: "160px" },
      },
      {
        componentConfig: {
          component: NTagCell,
          viewBuilder: V.buildDataTypes,
        } as ComponentConfig<typeof NTagCell>,
        header: NCPI_CATALOG_CATEGORY_LABEL.DATA_TYPE,
        id: NCPI_CATALOG_CATEGORY_KEY.DATA_TYPE,
        width: { max: "1.6fr", min: "160px" },
      },
      {
        componentConfig: {
          component: NTagCell,
          viewBuilder: V.buildStudyDesigns,
        } as ComponentConfig<typeof NTagCell>,
        header: NCPI_CATALOG_CATEGORY_LABEL.STUDY_DESIGN,
        id: NCPI_CATALOG_CATEGORY_KEY.STUDY_DESIGN,
        width: { max: "1.6fr", min: "160px" },
      },
      {
        componentConfig: {
          component: ConsentCodesCell,
          viewBuilder: V.buildConsentCodes,
        } as ComponentConfig<typeof ConsentCodesCell>,
        header: NCPI_CATALOG_CATEGORY_LABEL.CONSENT_CODE,
        id: NCPI_CATALOG_CATEGORY_KEY.CONSENT_CODE,
        width: { max: "1.6fr", min: "160px" },
      },
      {
        componentConfig: {
          component: BasicCell,
          viewBuilder: V.buildParticipantCount,
        } as ComponentConfig<typeof BasicCell>,
        filterFn: "inNumberRange",
        header: NCPI_CATALOG_CATEGORY_LABEL.PARTICIPANT_COUNT,
        id: NCPI_CATALOG_CATEGORY_KEY.PARTICIPANT_COUNT,
        width: { max: "1.16fr", min: "116px" },
      },
    ],
    tableOptions: {
      downloadFilename: "platforms",
      enableTableDownload: true,
      initialState: {
        columnVisibility: { [NCPI_CATALOG_CATEGORY_KEY.DB_GAP_ID]: false },
        sorting: [
          {
            desc: SORT_DIRECTION.ASCENDING,
            id: NCPI_CATALOG_CATEGORY_KEY.PLATFORM,
          },
        ],
      },
    },
  } as ListConfig<NCPICatalogPlatform>,
  listView: {
    disablePagination: true,
  },
  route: "platforms",
  staticLoadFile: "catalog/ncpi-platforms.json",
  ui: { enableTabs: true },
};
