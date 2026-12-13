import { expect, type Locator, type Page, test } from "@playwright/test";

import {
  FILTER_CHIP,
  getResultsTab,
  isSearchRequest,
  SEARCH_INPUT,
  submitQuery,
  TABLE_BODY,
  waitForResults,
} from "./helpers";

const PHONE_VIEWPORT = { height: 664, width: 390 };
const EXAMPLE_QUERY = "Diabetes studies with whole genome sequencing";
const VARIABLE_QUERY = "what variables measure blood pressure?";
const KEYBOARD_VISUAL_HEIGHT = 373;
const NARROW_PHONE_VIEWPORT = { height: 640, width: 360 };
const NARROW_FOOTER_MAX_HEIGHT = 56;
const DESKTOP_VIEWPORT = { height: 720, width: 1280 };
const MAX_RENDERED_ROWS = 100;
const STUDY_LINK = `${TABLE_BODY} a[href^="/research/studies/phs"]`;

test.use({ viewport: PHONE_VIEWPORT });

/**
 * Runs the home page's example query and waits for the answer on the Research page.
 * @param page - Playwright page.
 */
async function runExampleQuery(page: Page): Promise<void> {
  await page.goto("/");
  const chip = page.locator(
    `button[type="submit"][data-query="${EXAMPLE_QUERY}"]`
  );
  await waitForResults(page, () => chip.click());
  await page.waitForURL(/\/research\/studies/);
}

/**
 * Returns an element's bounding box.
 * @param locator - Element locator.
 * @returns Bounding box.
 * @throws Error when the element is not visible.
 */
async function getBox(
  locator: Locator
): Promise<{ height: number; width: number; x: number; y: number }> {
  const box = await locator.boundingBox();
  if (!box) throw new Error("Element is not visible");
  return box;
}

/**
 * Returns the conversation panel.
 * @param page - Playwright page.
 * @returns Conversation panel locator.
 */
function getPanel(page: Page): Locator {
  return page.getByTestId("research-panel");
}

/**
 * Returns the Search/Research toggle.
 * @param page - Playwright page.
 * @returns Toggle locator.
 */
function getToggle(page: Page): Locator {
  return getPanel(page).locator(".MuiToggleButtonGroup-root");
}

/**
 * Returns the Refine box.
 * @param page - Playwright page.
 * @returns Refine box locator.
 */
function getRefineBox(page: Page): Locator {
  return getPanel(page).locator(SEARCH_INPUT);
}

/**
 * Asserts that neither the document nor `main` scrolls sideways.
 * @param page - Playwright page.
 * @param width - Viewport width.
 */
async function expectNoSidewaysScroll(
  page: Page,
  width = PHONE_VIEWPORT.width
): Promise<void> {
  const widths = await page.evaluate(() => [
    document.documentElement.scrollWidth,
    document.querySelector("main")?.scrollWidth,
  ]);
  expect(widths).toEqual([width, width]);
}

test.describe("Research page on a phone", () => {
  test("shows the answer, the Refine box and a one-line footer without sideways scrolling", async ({
    page,
  }) => {
    await runExampleQuery(page);

    await expect(getToggle(page)).toBeVisible();
    await expect(
      getPanel(page).locator(".assistant-message-markdown").last()
    ).toBeInViewport();
    await expect(getRefineBox(page)).toBeInViewport({ ratio: 1 });

    const footer = page.locator("#footer");
    await expect(footer).toBeInViewport({ ratio: 1 });
    expect((await getBox(footer)).height).toBeLessThanOrEqual(40);

    const messages = getPanel(page).locator("form > .MuiStack-root");
    expect((await getBox(messages)).height).toBeGreaterThanOrEqual(
      PHONE_VIEWPORT.height / 2
    );

    await expectNoSidewaysScroll(page);
  });

  test("shows the studies as stacked rows on the Results tab", async ({
    page,
  }) => {
    await runExampleQuery(page);

    await getResultsTab(page).click();
    await expect(getRefineBox(page)).toBeHidden();

    const row = page.locator(`${TABLE_BODY} .MuiTableRow-root`).first();
    await expect(row).toBeInViewport();
    const box = await getBox(row);
    expect(box.x + box.width).toBeLessThanOrEqual(PHONE_VIEWPORT.width);

    const expand = row.locator("button[aria-expanded]");
    await expect(expand).toBeVisible();
    await expand.click();
    await expect(row).toContainText("Focus / Disease");

    await expectNoSidewaysScroll(page);
  });

  test("downloads the studies as TSV from the Results tab", async ({
    page,
  }) => {
    await runExampleQuery(page);

    await getResultsTab(page).click();
    const button = page.getByRole("button", { name: "Download TSV" });
    await expect(button).toBeInViewport({ ratio: 1 });
    const box = await getBox(button);
    expect(box.x + box.width).toBeLessThanOrEqual(PHONE_VIEWPORT.width);
    await expectNoSidewaysScroll(page);

    const [download] = await Promise.all([
      page.waitForEvent("download"),
      button.click(),
    ]);
    expect(download.suggestedFilename()).toMatch(/\.tsv$/);
  });

  test("keeps the Results tab open when a filter is removed", async ({
    page,
  }) => {
    await runExampleQuery(page);

    await getResultsTab(page).click();
    // waitForResults waits on the Send button, which the Results tab hides.
    const searchResponse = page.waitForResponse((response) =>
      isSearchRequest(response.request())
    );
    await page
      .locator(FILTER_CHIP)
      .first()
      .locator(".MuiChip-deleteIcon")
      .click();
    await searchResponse;
    await expect(getResultsTab(page)).toHaveAttribute("aria-selected", "true");
    await expect(page.locator(TABLE_BODY)).toBeInViewport();
  });

  test("keeps an earlier answer in place when a follow-up arrives", async ({
    page,
  }) => {
    await runExampleQuery(page);

    const firstAnswer = getPanel(page)
      .locator(".assistant-message-markdown")
      .first();
    await firstAnswer.evaluate((element) => {
      Object.assign(element, { kept: true });
    });
    await waitForResults(page, () => submitQuery(page, "also with BMI data"));
    await expect(
      getPanel(page).locator(".assistant-message-markdown")
    ).toHaveCount(2);
    expect(
      await firstAnswer.evaluate(
        (element) => (element as Element & { kept?: boolean }).kept
      )
    ).toBe(true);
  });

  test("leaves the Refine box unfocused after a chip, so no keyboard covers the answer", async ({
    page,
  }) => {
    await runExampleQuery(page);
    await expect(getRefineBox(page)).toBeVisible();
    await expect(getRefineBox(page)).not.toBeFocused();
  });

  test("leaves the Refine box unfocused after sending a typed question", async ({
    page,
  }) => {
    await page.goto("/research/studies");
    await waitForResults(page, () => submitQuery(page, EXAMPLE_QUERY));
    await expect(getRefineBox(page)).not.toBeFocused();
  });

  test("shows a loading icon in the conversation while a search runs", async ({
    page,
  }) => {
    await page.goto("/research/studies");
    const searching = getPanel(page).getByRole("status", { name: "Searching" });
    await waitForResults(page, async () => {
      await submitQuery(page, EXAMPLE_QUERY);
      await expect(searching).toBeInViewport();
    });
    await expect(searching).toHaveCount(0);
  });

  test("searches from an /example-queries chip", async ({ page }) => {
    await page.goto("/example-queries");
    const chip = page.locator("button[type='submit'][data-query]").first();
    await waitForResults(page, () => chip.click());
    await page.waitForURL(/\/research\/studies/);
    await expect(getResultsTab(page)).toBeVisible();
  });

  test("opens the Results tab from the See all button", async ({ page }) => {
    await runExampleQuery(page);

    const resultsTab = getResultsTab(page);
    await expect(resultsTab).toHaveAttribute("aria-selected", "false");
    await getPanel(page)
      .getByRole("button", { name: /^See all \d+ studies →$/ })
      .click();
    await expect(resultsTab).toHaveAttribute("aria-selected", "true");
  });

  test("shows the variables as stacked rows with a Download TSV button", async ({
    page,
  }) => {
    await page.goto("/research/studies");
    await waitForResults(page, () => submitQuery(page, VARIABLE_QUERY));

    const resultsTab = getResultsTab(page);
    await getPanel(page)
      .getByRole("button", { name: /^See all \d+ variables →$/ })
      .click();
    await expect(resultsTab).toHaveAttribute("aria-selected", "true");
    await expect(
      page.getByRole("button", { name: "Download TSV" })
    ).toBeInViewport({ ratio: 1 });

    const row = page.locator(`${TABLE_BODY} .MuiTableRow-root`).first();
    await row.locator("button[aria-expanded]").click();
    for (const header of ["Description", "Study", "dbGap"]) {
      await expect(row).toContainText(header);
    }

    await expectNoSidewaysScroll(page);
  });

  test("scrolls the Results tab as one page, so the table gets the screen", async ({
    page,
  }) => {
    await page.goto("/research/studies");
    await waitForResults(page, () => submitQuery(page, VARIABLE_QUERY));
    await getResultsTab(page).click();

    await page.evaluate(
      (height) => window.scrollBy(0, height),
      PHONE_VIEWPORT.height
    );
    await expect
      .poll(() => page.evaluate(() => window.scrollY))
      .toBeGreaterThan(0);
    await expect(getResultsTab(page)).not.toBeInViewport();

    // The table, not a box below the tabs and filters, fills the screen.
    const tableHeight = await page.locator(TABLE_BODY).evaluate((body) => {
      const { bottom, top } = body.getBoundingClientRect();
      return Math.min(bottom, window.innerHeight) - Math.max(top, 0);
    });
    expect(tableHeight).toBeGreaterThan(PHONE_VIEWPORT.height * 0.75);
    await expectNoSidewaysScroll(page);
  });

  test("virtualizes the Results table where scroll-driven animations aren't supported", async ({
    page,
  }) => {
    // Firefox and Safari before 26 lack them; findable-ui then falls back to the
    // table's own box, which on this tab has no height limit.
    await page.addInitScript(() => {
      const supports = CSS.supports.bind(CSS);
      CSS.supports = ((condition: string, value?: string): boolean => {
        if (condition.includes("timeline-scope")) return false;
        return value === undefined
          ? supports(condition)
          : supports(condition, value);
      }) as typeof CSS.supports;
    });
    await page.goto("/research/studies");
    await waitForResults(page, () => submitQuery(page, VARIABLE_QUERY));
    await getResultsTab(page).click();

    const rows = page.locator(`${TABLE_BODY} .MuiTableRow-root`);
    await expect(rows.first()).toBeInViewport();
    // The variables query returns 500 rows; only those near the screen render.
    expect(await rows.count()).toBeLessThan(MAX_RENDERED_ROWS);
  });

  test("keeps the Refine box above an on-screen keyboard", async ({ page }) => {
    // Headless Chromium has no on-screen keyboard: a stub visual viewport
    // shrinks the way a phone's does when its keyboard opens.
    await page.addInitScript(() => {
      const stub = new EventTarget();
      let height: number | null = null;
      Object.defineProperty(stub, "height", {
        get: () => height ?? window.innerHeight,
      });
      Object.defineProperty(stub, "scale", { get: () => 1 });
      Object.defineProperty(window, "visualViewport", {
        configurable: true,
        get: () => stub,
      });
      Object.assign(window, {
        setVisualHeight: (value: number): void => {
          height = value;
          stub.dispatchEvent(new Event("resize"));
        },
      });
    });
    await runExampleQuery(page);

    const refineBox = getRefineBox(page);
    await refineBox.click();
    await page.evaluate(
      (value) =>
        (
          window as unknown as { setVisualHeight: (value: number) => void }
        ).setVisualHeight(value),
      KEYBOARD_VISUAL_HEIGHT
    );

    await expect(getToggle(page)).toBeHidden();
    await expect(page.locator("#footer")).toBeHidden();
    expect((await getBox(page.locator("#app-layout"))).height).toBe(
      KEYBOARD_VISUAL_HEIGHT
    );
    const box = await getBox(refineBox);
    expect(box.y + box.height).toBeLessThanOrEqual(KEYBOARD_VISUAL_HEIGHT);

    await refineBox.blur();
    await expect(getToggle(page)).toBeVisible();
  });
});

test.describe("Research page on a narrow phone", () => {
  test.use({ viewport: NARROW_PHONE_VIEWPORT });

  test("shows the compact footer, wrapped instead of scrolling sideways", async ({
    page,
  }) => {
    await page.goto("/research/studies");
    await page.locator(SEARCH_INPUT).waitFor({ state: "visible" });
    // The links fit on one line in a fallback font; measure them in Inter.
    await page.evaluate(() => document.fonts.ready);

    const footer = page.locator("#footer");
    await expect(footer.getByAltText("NCPI Dataset Catalog")).toBeHidden();
    await expect(
      footer.getByRole("link", { name: "Powered by Clever Canary" })
    ).toBeVisible();
    await expect(footer).toBeInViewport({ ratio: 1 });
    expect((await getBox(footer)).height).toBeLessThanOrEqual(
      NARROW_FOOTER_MAX_HEIGHT
    );
    await expectNoSidewaysScroll(page, NARROW_PHONE_VIEWPORT.width);
  });
});

/**
 * Moves the style tags of MUI's own emotion cache, whose class names start
 * "css-", after this app's, so a rule of this app's that ties with MUI's on
 * specificity loses, whatever order the page loaded them in.
 * @param page - Playwright page.
 */
async function loadMuiStylesLast(page: Page): Promise<void> {
  await page.evaluate(() => {
    document
      .querySelectorAll('style[data-emotion^="css"]')
      .forEach((tag) => document.head.append(tag));
  });
}

test.describe("Research page on desktop", () => {
  test.use({ viewport: DESKTOP_VIEWPORT });

  test("focuses the Refine box on load", async ({ page }) => {
    await page.goto("/research/studies");
    await expect(getRefineBox(page)).toBeFocused();
  });

  test("shows the research assistant beside a study", async ({ page }) => {
    await page.goto("/research/studies/phs000220");
    await expect(page.locator("main h1")).toBeVisible();
    await expect(getRefineBox(page)).toBeVisible();
  });

  test("shows a study's Variables tab across both columns", async ({
    page,
  }) => {
    await page.goto("/research/studies/phs001293/variables");
    // The study's tabs span both columns; the research panel is a paper too.
    const tabs = page.locator("main .MuiTabs-root", {
      has: page.getByRole("tab", { name: /^Variables/ }),
    });
    const paper = page
      .locator("main .MuiPaper-root", { hasText: "Variable:" })
      .first();
    await expect(paper).toBeVisible();
    const [tabsBox, paperBox] = [await getBox(tabs), await getBox(paper)];
    expect(paperBox.width).toBeCloseTo(tabsBox.width, 0);
  });

  test("hides the phone tab bar and the See all button", async ({ page }) => {
    await page.goto("/research/studies");
    await waitForResults(page, () => submitQuery(page, EXAMPLE_QUERY));
    await loadMuiStylesLast(page);

    await expect(getPanel(page).locator(".MuiTabs-root")).toHaveCSS(
      "display",
      "none"
    );
    await expect(getResultsTab(page)).toBeVisible();
    await expect(
      getPanel(page).getByRole("button", { name: /^See all/ })
    ).toBeHidden();
  });
});

test.describe("Study detail page on a phone", () => {
  test("shows the study at full width, and its back arrow reopens the Results tab", async ({
    page,
  }) => {
    await runExampleQuery(page);
    await getResultsTab(page).click();
    await page.locator(STUDY_LINK).first().click();
    await page.waitForURL(/\/research\/studies\/phs/);

    // The first render, before the breakpoint is known, is the desktop layout.
    await expect(getPanel(page)).toHaveCount(0);
    const title = page.locator("main h1");
    await expect(title).toBeInViewport();
    const box = await getBox(title);
    expect(box.x + box.width).toBeLessThanOrEqual(PHONE_VIEWPORT.width);
    await expectNoSidewaysScroll(page);

    await page.locator('main a[href="/research/studies"]').click();
    await page.waitForURL(/\/research\/studies$/);
    await expect(getResultsTab(page)).toHaveAttribute("aria-selected", "true");
    await expect(
      page.locator(`${TABLE_BODY} .MuiTableRow-root`).first()
    ).toBeInViewport();
  });

  test("runs the Variables tab's papers edge to edge, as they drop their side borders", async ({
    page,
  }) => {
    await page.goto("/research/studies/phs001293/variables");
    const paper = page.locator("main .MuiPaper-root").first();
    await expect(paper).toBeVisible();
    const box = await getBox(paper);
    expect([box.x, box.width]).toEqual([0, PHONE_VIEWPORT.width]);
    await expectNoSidewaysScroll(page);
  });
});
