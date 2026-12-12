import { FormEvent } from "react";
import { getPhoneTabKey, isChipSubmit, isResearchRoute } from "./utils";

/**
 * Builds a submit event from the given submitter.
 * @param submitter - Element that submitted the form, or null for the Enter key.
 * @returns Form submit event.
 */
function submitEvent(
  submitter: HTMLElement | null
): FormEvent<HTMLFormElement> {
  return {
    nativeEvent: { submitter },
  } as unknown as FormEvent<HTMLFormElement>;
}

describe("isResearchRoute", () => {
  it("is true for the Research page and its study pages", () => {
    expect(isResearchRoute("/research/[researchType]")).toBe(true);
    expect(isResearchRoute("/research/[researchType]/[...studyParams]")).toBe(
      true
    );
  });

  it("is false for the rest of the site", () => {
    expect(isResearchRoute("/")).toBe(false);
    expect(isResearchRoute("/[entityListType]")).toBe(false);
    expect(isResearchRoute("/studies/[...params]")).toBe(false);
  });
});

describe("getPhoneTabKey", () => {
  it("keeps one key across the Research pages", () => {
    expect(getPhoneTabKey("/research/[researchType]")).toBe(
      getPhoneTabKey("/research/[researchType]/[...studyParams]")
    );
  });

  it("changes the key between the Research pages and the rest of the site", () => {
    expect(getPhoneTabKey("/research/[researchType]")).not.toBe(
      getPhoneTabKey("/")
    );
  });
});

describe("isChipSubmit", () => {
  it("is true for a chip, whose data-query holds the query", () => {
    const chip = document.createElement("button");
    chip.dataset.query = "diabetes studies";
    expect(isChipSubmit(submitEvent(chip))).toBe(true);
  });

  it("is false for the send button and for the Enter key", () => {
    expect(isChipSubmit(submitEvent(document.createElement("button")))).toBe(
      false
    );
    expect(isChipSubmit(submitEvent(null))).toBe(false);
  });
});
