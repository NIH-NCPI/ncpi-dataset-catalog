import { stringifyValues } from "@databiosphere/findable-ui/lib/common/utils";
import { Breadcrumb } from "@databiosphere/findable-ui/lib/components/common/Breadcrumbs/breadcrumbs";
import { KeyElType } from "@databiosphere/findable-ui/lib/components/common/KeyValuePairs/components/KeyElType/keyElType";
import { ValueElType } from "@databiosphere/findable-ui/lib/components/common/KeyValuePairs/components/ValueElType/valueElType";
import { Key, KeyValuePairs, KeyValuePairsProps, Value } from "@databiosphere/findable-ui/lib/components/common/KeyValuePairs/keyValuePairs";
import { BackPageHero } from "@databiosphere/findable-ui/lib/components/Layout/components/BackPage/components/BackPageHero/backPageHero";
import { ANCHOR_TARGET } from "@databiosphere/findable-ui/lib/components/Links/common/entities";
import { Link } from "@databiosphere/findable-ui/lib/components/Links/components/Link/link";
import { Links } from "@databiosphere/findable-ui/lib/components/Links/links";
import { MarkdownRenderer } from "@databiosphere/findable-ui/lib/components/MarkdownRenderer/markdownRenderer";
import { BasicCell } from "@databiosphere/findable-ui/lib/components/Table/components/TableCell/components/BasicCell/basicCell";
import { IdentityCell } from "@databiosphere/findable-ui/lib/components/Table/components/TableCell/components/IdentityCell/identityCell";
import { NTagCell } from "@databiosphere/findable-ui/lib/components/Table/components/TableCell/components/NTagCell/nTagCell";
import { ViewContext } from "@databiosphere/findable-ui/lib/config/entities";
import React, { ReactElement } from "react";
import {
  NCPICatalogEntity,
  NCPICatalogPlatform,
  NCPICatalogStudy,
  PLATFORM,
} from "../../../../apis/catalog/ncpi-catalog/common/entities";
import { ConsentCodeList } from "../../../../components/Detail/components/ConsentCodeList/consentCodeList";
import { KeyValues } from "../../../../components/Detail/components/KeyValues/keyValues";
import { Publications } from "../../../../components/Detail/components/Publications/publications";
import { Tabs } from "../../../../components/Detail/components/Tabs/tabs";
import { Variables } from "../../../../components/Detail/components/Variables/variables";
import { METADATA_KEY } from "../../../../components/Index/common/entities";
import { getPluralizedMetadataLabel } from "../../../../components/Index/common/indexTransformer";
import { ConsentCodesCell } from "../../../../components/Index/components/ConsentCodesCell/consentCodesCell";
import { MDX_COMPONENTS } from "../../../../components/MarkdownRenderer/constants";
import { RequestAccess } from "../../../../components/RequestAccess/requestAccess";
import { getPlatformUrl } from "../../../../utils/platformUrls";
import { buildStudyIdentityChips } from "./studyIdentity/utils";

/**
 * Build props for Publications component from the given NCPI study.
 * @param ncpiCatalogStudy - NCPI catalog study.
 * @returns Model to be used as props for the Publications component.
 */
export const buildPublications = (
  ncpiCatalogStudy: NCPICatalogStudy,
): React.ComponentProps<typeof Publications> => {
  return {
    publications: ncpiCatalogStudy.publications ?? [],
  };
};

/**
 * Build props for Variables component from the given NCPI study.
 * @param ncpiCatalogStudy - NCPI catalog study.
 * @returns Model to be used as props for the Variables component.
 */
export const buildVariables = (
  ncpiCatalogStudy: NCPICatalogStudy,
): React.ComponentProps<typeof Variables> => {
  return {
    studyAccession: ncpiCatalogStudy.studyAccession,
    variableSummary: ncpiCatalogStudy.variableSummary ?? null,
  };
};

/**
 * Build props for ConsentCodesCell component from the given NCPI entity.
 * @param ncpiCatalogEntry - NCPI catalog entity.
 * @returns Model to be used as props for the ConsentCodesCell component.
 */
export const buildConsentCodes = (
  ncpiCatalogEntry: NCPICatalogEntity,
): React.ComponentProps<typeof ConsentCodesCell> => {
  return {
    consentCode: ncpiCatalogEntry.consentCode,
    consentLongName: ncpiCatalogEntry.consentLongName,
    label: getPluralizedMetadataLabel(METADATA_KEY.CONSENT_CODE),
  };
};

/**
 * Build props for data types NTagCell component from the given NCPI entity.
 * @param ncpiCatalogEntry - NCPI catalog entity.
 * @returns Model to be used as props for the NTagCell component.
 */
export const buildDataTypes = (
  ncpiCatalogEntry: NCPICatalogEntity,
): React.ComponentProps<typeof NTagCell> => {
  return {
    label: getPluralizedMetadataLabel(METADATA_KEY.DATA_TYPE),
    values: ncpiCatalogEntry.dataType,
  };
};

/**
 * Build props for dbGaPId BasicCell component from the given NCPI entity.
 * @param ncpiCatalogStudy - NCPI catalog study.
 * @returns Model to be used as props for the BasicCell component.
 */
export const buildDbGapId = (
  ncpiCatalogStudy: NCPICatalogStudy,
): React.ComponentProps<typeof BasicCell> => {
  return {
    value: ncpiCatalogStudy.dbGapId,
  };
};

/**
 * Build props for dbGaPIds NTagCell component from the given NCPI entity.
 * @param ncpiCatalogPlatform - NCPI catalog platform.
 * @returns Model to be used as props for the NTagCell component.
 */
export const buildDbGapIds = (
  ncpiCatalogPlatform: NCPICatalogPlatform,
): React.ComponentProps<typeof NTagCell> => {
  return {
    label: getPluralizedMetadataLabel(METADATA_KEY.DBGAP_ID),
    values: ncpiCatalogPlatform.dbGapId,
  };
};

/**
 * Build props for focus/disease BasicCell component from the given NCPI entity.
 * @param ncpiCatalogStudy - NCPI catalog study.
 * @returns Model to be used as props for the BasicCell component.
 */
export const buildFocus = (
  ncpiCatalogStudy: NCPICatalogStudy,
): React.ComponentProps<typeof BasicCell> => {
  return {
    value: ncpiCatalogStudy.focus,
  };
};

/**
 * Build props for focus/diseases NTagCell component from the given NCPI entity.
 * @param ncpiCatalogPlatform - NCPI catalog platform.
 * @returns Model to be used as props for the NTagCell component.
 */
export const buildFocusDiseases = (
  ncpiCatalogPlatform: NCPICatalogPlatform,
): React.ComponentProps<typeof NTagCell> => {
  return {
    label: getPluralizedMetadataLabel(METADATA_KEY.FOCUS_DISEASE),
    values: ncpiCatalogPlatform.focus,
  };
};

/**
 * Build props for participant count BasicCell component from the given NCPI entity.
 * @param ncpiCatalogEntry - NCPI catalog entity.
 * @returns Model to be used as props for the BasicCell component.
 */
export const buildParticipantCount = (
  ncpiCatalogEntry: NCPICatalogEntity,
): React.ComponentProps<typeof BasicCell> => {
  return {
    value: ncpiCatalogEntry.participantCount,
  };
};

/**
 * Build props for platform BasicCell component from the given NCPI entity.
 * @param ncpiCatalogPlatform - NCPI catalog platform.
 * @returns Model to be used as props for the BasicCell component.
 */
export const buildPlatform = (
  ncpiCatalogPlatform: NCPICatalogPlatform,
): React.ComponentProps<typeof BasicCell> => {
  return {
    value: ncpiCatalogPlatform.platform,
  };
};

/**
 * Build props for platforms NTagCell component from the given NCPI entity.
 * @param ncpiCatalogStudy - NCPI catalog study.
 * @returns Model to be used as props for the NTagCell component.
 */
export const buildPlatforms = (
  ncpiCatalogStudy: NCPICatalogStudy,
): React.ComponentProps<typeof NTagCell> => {
  return {
    label: getPluralizedMetadataLabel(METADATA_KEY.PLATFORM),
    values: ncpiCatalogStudy.platform,
  };
};

/**
 * Build props for Links component for the "Applying For Access" section.
 * @returns model to be used as props for the Links component.
 */
export const buildStudyApplyingForAccess = (): React.ComponentProps<
  typeof Links
> => {
  return {
    links: [
      {
        label: "dbGaP FAQ",
        target: ANCHOR_TARGET.BLANK,
        url: "https://www.ncbi.nlm.nih.gov/books/NBK5295/",
      },
      {
        label: "dbGaP Access Request Video Tutorial",
        target: ANCHOR_TARGET.BLANK,
        url: "https://www.youtube.com/watch?v=m0xp_cCO7kA",
      },
    ],
  };
};

/**
 * Build props for MarkdownRenderer component from the given NCPI entity.
 * @param ncpiCatalogStudy - NCPI catalog study.
 * @returns model to be used as props for the MarkdownRenderer component.
 */
export const buildStudyDescription = (
  ncpiCatalogStudy: NCPICatalogStudy,
): React.ComponentProps<typeof MarkdownRenderer> => {
  return {
    components: MDX_COMPONENTS,
    value: ncpiCatalogStudy.studyDescription || "None",
  };
};

/**
 * Build props for study designs NTagCell component from the given NCPI entity.
 * @param ncpiCatalogEntity - NCPI catalog entity.
 * @returns Model to be used as props for the NTagCell component.
 */
export const buildStudyDesigns = (
  ncpiCatalogEntity: NCPICatalogEntity,
): React.ComponentProps<typeof NTagCell> => {
  return {
    label: getPluralizedMetadataLabel(METADATA_KEY.STUDY_DESIGN),
    values: ncpiCatalogEntity.studyDesign,
  };
};

/**
 * Build props for KeyValuePairs component from the given NCPI entity.
 * @param ncpiCatalogStudy - NCPI catalog study.
 * @returns model to be used as props for the KeyValuePairs component.
 */
export const buildStudyDetails = (
  ncpiCatalogStudy: NCPICatalogStudy,
): React.ComponentProps<typeof KeyValuePairs> => {
  const { dbGapId, platform, studyAccession } = ncpiCatalogStudy;
  const keyValuePairs = new Map<Key, Value>();
  keyValuePairs.set("Platforms", stringifyValues(platform));
  keyValuePairs.set("View in dbGaP", getStudyDbGapIdKeyValue(studyAccession));
  keyValuePairs.set("APIs", getStudyAPIKeyValue(dbGapId));
  return {
    KeyElType: KeyElType,
    KeyValuesElType: KeyValues,
    ValueElType: ValueElType,
    keyValuePairs,
  };
};

/**
 * Build props for BackPageHero component from the given NCPI entity.
 * @param ncpiCatalogStudy - NCPI catalog study.
 * @param viewContext - View context.
 * @returns model to be used as props for the BackPageHero component.
 */
export const buildStudyHero = (
  ncpiCatalogStudy: NCPICatalogStudy,
  viewContext: ViewContext<NCPICatalogStudy>,
): React.ComponentProps<typeof BackPageHero> => {
  const { title } = ncpiCatalogStudy;
  return {
    actions: RequestAccess({ ncpiCatalogStudy }),
    breadcrumbs: getCatalogBreadcrumbs(viewContext, title),
    children: <Tabs key="study-detail-tabs" {...ncpiCatalogStudy} />,
    title: title,
  };
};

/**
 * Build props for the study IdentityCell component from the given NCPI study.
 * The title links to the study detail page only when the study has an accession.
 * @param ncpiCatalogStudy - NCPI catalog study.
 * @returns Model to be used as props for the IdentityCell component.
 */
export const buildStudyIdentity = (
  ncpiCatalogStudy: NCPICatalogStudy,
): React.ComponentProps<typeof IdentityCell> => {
  const {
    consentCode,
    consentLongName,
    dbGapId,
    platform,
    studyAccession,
    title,
  } = ncpiCatalogStudy;
  return {
    chips: buildStudyIdentityChips({
      consentCodes: consentCode,
      consentLongNames: consentLongName,
      dbGapId,
      platforms: platform,
    }),
    title: {
      label: title,
      url: studyAccession ? `/studies/${dbGapId}` : "",
    },
  };
};

/**
 * Build props for Details component from the given NCPI entity.
 * @param ncpiCatalogStudy - NCPI catalog study.
 * @returns model to be used as props for the Details component.
 */
export const buildStudySummary = (
  ncpiCatalogStudy: NCPICatalogStudy,
): KeyValuePairsProps & { title: string } => {
  const {
    consentCode,
    consentLongName,
    dataType,
    focus,
    participantCount,
    studyDesign,
  } = ncpiCatalogStudy;
  const keyValuePairs = new Map<Key, Value>();
  keyValuePairs.set(
    "Consent Codes",
    ConsentCodeList({ consentCode, consentLongName }),
  );
  keyValuePairs.set("Focus / Diseases", focus);
  keyValuePairs.set("Study Design", stringifyValues(studyDesign));
  keyValuePairs.set("Data Types", stringifyValues(dataType));
  keyValuePairs.set("Subjects", participantCount.toLocaleString());
  return {
    keyValuePairs,
    title: "Summary",
  };
};

/**
 * Build props for studies Link component from the given NCPI entity.
 * @param ncpiCatalogPlatform - NCPI catalog platform.
 * @returns Model to be used as props for the Link component.
 */
export const buildToStudies = (
  ncpiCatalogPlatform: NCPICatalogPlatform,
): React.ComponentProps<typeof Link> => {
  const { platform, title } = ncpiCatalogPlatform;
  const queryParams = new URLSearchParams();
  queryParams.set("filter", JSON.stringify([
    {
      categoryKey: "platform",
      value: [platform],
    },
  ]));
  return {
    label: `${title.length} studies`,
    url: `/studies?${queryParams.toString()}`,
  };
};

/**
 * Build props for Links component with deep links to each platform hosting the study.
 * @param ncpiCatalogStudy - NCPI catalog study.
 * @returns model to be used as props for the Links component.
 */
export const buildPlatformLinks = (
  ncpiCatalogStudy: NCPICatalogStudy,
): React.ComponentProps<typeof Links> => {
  const links: React.ComponentProps<typeof Links>["links"] = [];
  for (const platform of ncpiCatalogStudy.platform) {
    const link = getPlatformLink(ncpiCatalogStudy, platform);
    if (link) {
      links.push(link);
    }
  }
  return { links };
};

/**
 * Returns catalog related breadcrumbs.
 * @param viewContext - View context.
 * @param lastCrumbText - Study title to be displayed as last crumb text.
 * @returns catalog breadcrumbs.
 */
function getCatalogBreadcrumbs(
  viewContext: ViewContext<NCPICatalogStudy>,
  lastCrumbText?: string,
): Breadcrumb[] {
  const { label, route } = viewContext.entityConfig;
  const firstCrumb = {
    path: `/${route}`,
    text: label,
  };
  const breadcrumbs = [firstCrumb];
  if (lastCrumbText) {
    breadcrumbs.push({ path: "", text: lastCrumbText });
  }
  return breadcrumbs;
}

/**
 * Returns the KeyValuePair value for the specified NCPI entity.
 * @param dbGapId - Study identifier.
 * @returns the KeyValuePair value for study APIs as a ReactElement.
 */
function getStudyAPIKeyValue(dbGapId: string): ReactElement {
  return (
    <Links
      links={[
        {
          label: "dbGaP FHIR",
          target: ANCHOR_TARGET.BLANK,
          url: `https://dbgap-api.ncbi.nlm.nih.gov/fhir/x1/ResearchStudy?_id=${dbGapId}&_format=json`,
        },
      ]}
    />
  );
}

/**
 * Returns the KeyValuePair value for the specified NCPI entity.
 * @param studyAccession - Study identifier with version.
 * @returns the KeyValuePair value for study dbGap Id as a ReactElement.
 */
function getStudyDbGapIdKeyValue(studyAccession: string): ReactElement {
  return Link({
    label: studyAccession,
    target: ANCHOR_TARGET.BLANK,
    url: `https://www.ncbi.nlm.nih.gov/projects/gap/cgi-bin/study.cgi?study_id=${studyAccession}`,
  });
}

/**
 * Returns a link config for the given platform, or null if no link is available.
 * @param ncpiCatalogStudy - NCPI catalog study.
 * @param platform - Platform to generate a link for.
 * @returns link config or null.
 */
function getPlatformLink(
  ncpiCatalogStudy: NCPICatalogStudy,
  platform: PLATFORM,
): React.ComponentProps<typeof Links>["links"][number] | null {
  const url = getPlatformUrl(ncpiCatalogStudy, platform);
  if (!url) return null;
  const labels: Record<PLATFORM, string> = {
    [PLATFORM.ANVIL]: "View in AnVIL",
    [PLATFORM.BDC]: "View BDC Studies",
    [PLATFORM.CRDC]: "View in CRDC",
    [PLATFORM.DBGAP]: "View in dbGaP",
    [PLATFORM.KFDRC]: "View KFDRC Studies",
  };
  return {
    label: labels[platform],
    target: ANCHOR_TARGET.BLANK,
    url,
  };
}
