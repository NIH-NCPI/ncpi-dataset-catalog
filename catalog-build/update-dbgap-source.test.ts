import fs from "fs";
import {
  PLATFORM,
  PlatformStudy,
} from "../app/apis/catalog/ncpi-catalog/common/entities";
import { dbgapCsvPath, Platform } from "./constants";
import {
  getPlatformStudiesStudyIds,
  sourcePath,
  updatePlatformStudiesAndReportNewStudies,
} from "./utils";

jest.mock("fs");
jest.mock("./utils", () => ({
  getPlatformStudiesStudyIds: jest.fn(),
  sourcePath: "dashboard-source-ncpi.tsv",
  updatePlatformStudiesAndReportNewStudies: jest.fn(),
}));

const mockFs = jest.mocked(fs);
const mockGetPlatformStudiesStudyIds = jest.mocked(getPlatformStudiesStudyIds);
const mockUpdatePlatformStudies = jest.mocked(
  updatePlatformStudiesAndReportNewStudies
);

const ADVANCED_SEARCH_CSV = [
  "accession,name,description",
  "phs000001.v1.p1,Study one,First",
  "",
  "phs000001.v2.p1,Study one,Second version",
  '"phs000002.v1.p1","Study, two","On another platform"',
  'phs000003.v1.p1,Study three,"Line one',
  'line ""two"""',
  "not-an-accession,Bad row,Ignored",
  "",
].join("\n");

const PLATFORM_STUDIES: PlatformStudy[] = [
  { dbGapId: "phs000001", platform: PLATFORM.DBGAP },
  { dbGapId: "phs000002", platform: PLATFORM.ANVIL },
];

describe("update-dbgap-source", () => {
  it("passes the unique dbGaP base ids from the advanced search CSV that no other platform holds", async () => {
    mockFs.readFileSync.mockReturnValue(ADVANCED_SEARCH_CSV);
    mockGetPlatformStudiesStudyIds.mockResolvedValue([
      PLATFORM_STUDIES,
      ["phs000001"],
    ]);
    const updated = new Promise<unknown[]>((resolve) =>
      mockUpdatePlatformStudies.mockImplementation((...args) => resolve(args))
    );

    await import("./update-dbgap-source");

    expect(await updated).toEqual([
      Platform.DBGAP,
      PLATFORM_STUDIES,
      ["phs000001", "phs000003"],
      ["phs000001"],
      sourcePath,
    ]);
    expect(mockFs.readFileSync).toHaveBeenCalledWith(dbgapCsvPath, "utf-8");
    expect(mockGetPlatformStudiesStudyIds).toHaveBeenCalledWith(
      sourcePath,
      Platform.DBGAP
    );
  });
});
