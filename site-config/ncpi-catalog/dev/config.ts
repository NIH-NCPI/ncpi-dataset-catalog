import { VIEW_KIND } from "@databiosphere/findable-ui/lib/common/categories/views/types";
import { DataDictionaryConfig } from "@databiosphere/findable-ui/lib/common/entities";
import { FILTER_SORT } from "@databiosphere/findable-ui/lib/common/filters/sort/config/types";
import { Logo } from "@databiosphere/findable-ui/lib/components/Layout/components/Header/components/Content/components/Logo/logo";
import { SiteConfig } from "@databiosphere/findable-ui/lib/config/entities";
import { buildDataDictionary } from "app/viewModelBuilders/dataDictionaryMapper/dataDictionaryMapper";
import { TABLE_OPTIONS } from "app/viewModelBuilders/dataDictionaryMapper/tableOptions";
import { ROUTES } from "routes/constants";
import { GIT_HUB_REPO_URL } from "../../common/constants";
import {
  NCPI_CATALOG_CATEGORY_KEY,
  NCPI_CATALOG_CATEGORY_LABEL,
} from "../category";
import dataDictionary from "./dataDictionary/data-dictionary.json";
import { exportConfig } from "./export/export";
import { platformsEntityConfig } from "./index/platformsEntityConfig";
import { studiesEntityConfig } from "./index/studiesEntityConfig";
import { socialMedia } from "./socialMedia";

const logoNcpi = "/images/logoNCPI.png";

// Template constants
const APP_TITLE = "NCPI Dataset Catalog";
const BROWSER_URL = "https://ncpi-data.dev.clevercanary.com";
const SLOGAN = "NIH Cloud Platform Interoperability Effort";

const config: SiteConfig = {
  ai: {
    enabled: true,
    prompt: {
      inputPlaceholder: "Search for studies or variables",
      suggestions: [
        {
          label: "Smoking + BMI in heart disease",
          query:
            "I'm looking for smoking and BMI data in cardiovascular disease studies",
          variant: "CHIP",
        },
        {
          label: "WGS for cardiovascular outcomes",
          query:
            "I'm interested in whole genome sequencing data for cardiovascular outcomes",
          variant: "CHIP",
        },
        {
          label: "RNA-Seq in pancreatic cancer",
          query: "I'm interested in RNA-Seq data for pancreatic cancer",
          variant: "CHIP",
        },
      ],
      text: "Hello! Describe your research question and I'll help you find matching datasets across 2,944 studies from AnVIL, BDC, CRDC, and KFDRC.",
    },
    routes: { research: "/research/studies", search: "/studies" },
    url: "https://ffbijgxxf2.us-east-1.awsapprunner.com/search",
  },
  analytics: {
    gtmAuth: "hQW1TUjhQSW9j0XTXzshYA", // GTM environment-specific
    gtmId: "GTM-55VGZN8",
    gtmPreview: "env-3",
  },
  appTitle: APP_TITLE,
  authentication: undefined,
  browserURL: BROWSER_URL,
  categoryGroupConfig: {
    categoryGroups: [
      {
        categoryConfigs: [
          {
            chart: { enable: false },
            key: NCPI_CATALOG_CATEGORY_KEY.PLATFORM,
            label: NCPI_CATALOG_CATEGORY_LABEL.PLATFORM,
          },
          {
            chart: { enable: false },
            key: NCPI_CATALOG_CATEGORY_KEY.TITLE,
            label: NCPI_CATALOG_CATEGORY_LABEL.TITLE,
          },
          {
            chart: { enable: false },
            key: NCPI_CATALOG_CATEGORY_KEY.DB_GAP_ID,
            label: NCPI_CATALOG_CATEGORY_LABEL.DB_GAP_ID,
          },
          {
            key: NCPI_CATALOG_CATEGORY_KEY.FOCUS,
            label: NCPI_CATALOG_CATEGORY_LABEL.FOCUS,
          },
          {
            key: NCPI_CATALOG_CATEGORY_KEY.DATA_TYPE,
            label: NCPI_CATALOG_CATEGORY_LABEL.DATA_TYPE,
          },
          {
            key: NCPI_CATALOG_CATEGORY_KEY.STUDY_DESIGN,
            label: NCPI_CATALOG_CATEGORY_LABEL.STUDY_DESIGN,
          },
          {
            chart: { enable: false },
            key: NCPI_CATALOG_CATEGORY_KEY.CONSENT_CODE,
            label: NCPI_CATALOG_CATEGORY_LABEL.CONSENT_CODE,
          },
          {
            key: NCPI_CATALOG_CATEGORY_KEY.PARTICIPANT_COUNT,
            label: NCPI_CATALOG_CATEGORY_LABEL.PARTICIPANT_COUNT,
            viewKind: VIEW_KIND.RANGE,
          },
        ],
      },
    ],
    key: "ncpi-catalog",
  },
  contentDir: "ncpi-catalog",
  dataDictionaries: [
    {
      dataDictionary: buildDataDictionary(dataDictionary),
      path: "ncpi-dataset-catalog",
      tableOptions: TABLE_OPTIONS,
    },
  ] as unknown as DataDictionaryConfig[],
  dataSource: {
    defaultListParams: {
      size: "25",
      sort: "entryId",
    },
    // Base URL for entity-service fetches (the studies list apiPath). "/"
    // resolves same-origin in every environment; this catalog has no Azul
    // backend. (Replaces a vestigial single-cell explorer service URL.)
    url: "/",
  },
  enableEntitiesView: true,
  entities: [platformsEntityConfig, studiesEntityConfig],
  export: exportConfig,
  exportToTerraUrl: "https://app.terra.bio",
  filterSort: { sortBy: FILTER_SORT.COUNT },
  gitHubUrl: GIT_HUB_REPO_URL,
  layout: {
    footer: {
      /* Footer is overridden by app/components/Layout/components/Footer */
    },
    header: {
      authenticationEnabled: false,
      logo: Logo({
        alt: APP_TITLE,
        height: 36,
        link: "/",
        src: logoNcpi,
      }),
      navigation: [
        undefined,
        undefined,
        [
          {
            label: "Example Queries",
            url: ROUTES.EXAMPLE_QUERIES,
          },
          {
            label: "About",
            url: ROUTES.ABOUT,
          },
          {
            label: "Data Dictionary",
            url: ROUTES.DATA_DICTIONARY,
          },
        ],
      ],
      searchEnabled: false,
      searchURL: ``,
      slogan: SLOGAN,
      socialMedia: socialMedia,
    },
  },
  redirectRootToPath: "/",
  themeOptions: {
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          html: {
            overscrollBehavior: "none",
          },
        },
      },
    },
    palette: {
      primary: {
        dark: "#003E76",
        lightest: "#E6EFF6",
        main: "#28285B",
      },
    },
  },
};

export default config;
