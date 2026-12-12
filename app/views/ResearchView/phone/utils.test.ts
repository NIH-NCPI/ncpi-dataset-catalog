import { getPhoneTabKey, isResearchRoute } from "./utils";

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
