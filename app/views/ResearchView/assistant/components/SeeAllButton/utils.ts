import { Response } from "../../../types/response";

/**
 * Returns the label for a count of results.
 * @param count - Number of results, at least 1.
 * @param singular - Noun for one result.
 * @param plural - Noun for more than one.
 * @returns Button label.
 */
function formatLabel(count: number, singular: string, plural: string): string {
  return count === 1 ? `See 1 ${singular} →` : `See all ${count} ${plural} →`;
}

/**
 * Returns the "See all" button's label for a response, or null when it found nothing.
 * Studies come first, as in the results table the button opens. A single result
 * reads "See 1 study →" or "See 1 variable →".
 * @param response - Search response.
 * @returns Button label, or null.
 */
export function getSeeAllLabel(response: Response): string | null {
  if (response.totalStudies > 0) {
    return formatLabel(response.totalStudies, "study", "studies");
  }
  if (response.totalVariables > 0) {
    return formatLabel(response.totalVariables, "variable", "variables");
  }
  return null;
}
