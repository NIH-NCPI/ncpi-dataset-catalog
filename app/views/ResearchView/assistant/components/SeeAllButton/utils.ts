import { Response } from "../../../types/response";

/**
 * Returns the "See all" button's label for a response, or null when it found nothing.
 * Studies come first, as in the results table the button opens.
 * @param response - Search response.
 * @returns Button label, or null.
 */
export function getSeeAllLabel(response: Response): string | null {
  if (response.totalStudies > 0) {
    return `See all ${response.totalStudies} studies →`;
  }
  if (response.totalVariables > 0) {
    return `See all ${response.totalVariables} variables →`;
  }
  return null;
}
