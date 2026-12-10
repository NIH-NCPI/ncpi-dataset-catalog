import type { Response } from "../../../types/response";
import { getSeeAllLabel } from "./utils";

/**
 * Builds a response with the given totals.
 * @param totalStudies - Study count.
 * @param totalVariables - Variable count.
 * @returns Response.
 */
function buildResponse(totalStudies: number, totalVariables: number): Response {
  return {
    intent: "study",
    message: null,
    query: { mentions: [], message: null },
    studies: [],
    timing: { lookupMs: 0, pipelineMs: 0, totalMs: 0 },
    totalStudies,
    totalVariables,
    variables: [],
  } as Response;
}

describe("getSeeAllLabel", () => {
  it("counts studies", () => {
    expect(getSeeAllLabel(buildResponse(9, 0))).toBe("See all 9 studies →");
  });

  it("counts variables when there are no studies", () => {
    expect(getSeeAllLabel(buildResponse(0, 42))).toBe("See all 42 variables →");
  });

  it("counts studies when there are both, as the results table shows", () => {
    expect(getSeeAllLabel(buildResponse(3, 42))).toBe("See all 3 studies →");
  });

  it('drops "all" and uses the singular for one study', () => {
    expect(getSeeAllLabel(buildResponse(1, 0))).toBe("See 1 study →");
  });

  it('drops "all" and uses the singular for one variable', () => {
    expect(getSeeAllLabel(buildResponse(0, 1))).toBe("See 1 variable →");
  });

  it("returns null when nothing was found", () => {
    expect(getSeeAllLabel(buildResponse(0, 0))).toBeNull();
  });
});
