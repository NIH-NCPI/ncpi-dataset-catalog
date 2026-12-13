import { KeyValuePairs } from "@databiosphere/findable-ui/lib/components/common/KeyValuePairs/keyValuePairs";
import { render, screen } from "@testing-library/react";
import {
  type NCPICatalogStudy,
  PLATFORM,
} from "../../../../apis/catalog/ncpi-catalog/common/entities";
import { buildStudyDetails } from "./viewModelBuilders";

const STUDY: NCPICatalogStudy = {
  consentCode: ["GRU"],
  consentLongName: { GRU: "General Research Use" },
  dataType: ["WGS"],
  dbGapId: "phs000000",
  duosUrl: null,
  focus: "Test Disease",
  gdcProjectId: null,
  participantCount: 100,
  platform: [PLATFORM.ANVIL],
  publications: [],
  studyAccession: "phs000000.v1.p1",
  studyDesign: ["Cohort"],
  title: "Test Study",
  variableSummary: null,
};

describe("buildStudyDetails", () => {
  it("renders the study details, including the APIs links", () => {
    render(<KeyValuePairs {...buildStudyDetails(STUDY)} />);
    expect(screen.getByText("Platforms")).toBeTruthy();
    expect(screen.getByRole("link", { name: "dbGaP FHIR" })).toBeTruthy();
  });
});
