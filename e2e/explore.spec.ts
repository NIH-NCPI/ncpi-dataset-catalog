import { expect, type Locator, type Page, test } from "@playwright/test";

import { FILTER_CHIP, TABLE_BODY } from "./helpers";

const NO_QUERY_CLIENT = "No QueryClient set";

/**
 * Expects the Studies list to be filtered to BDC and sorted by Participants.
 * @param page - Playwright page.
 */
async function expectBdcFilterAndParticipantsSort(page: Page): Promise<void> {
  await expect(page.locator(FILTER_CHIP)).toHaveText([/BDC$/]);
  await expect(getSortLabel(page, "Participants")).toHaveClass(/Mui-active/);
}

/**
 * Returns the sort label of the given column header.
 * @param page - Playwright page.
 * @param column - Column header text.
 * @returns Sort label locator.
 */
function getSortLabel(page: Page, column: string): Locator {
  return page.getByRole("table").getByRole("button", { name: column });
}

/**
 * Switches to the entity list tab with the given name.
 * @param page - Playwright page.
 * @param name - Tab name.
 * @param path - Path the tab opens.
 */
async function switchTab(
  page: Page,
  name: string,
  path: string
): Promise<void> {
  await page.getByRole("tab", { name }).click();
  await page.waitForURL((url) => url.pathname === path);
  await waitForRows(page);
}

/**
 * Waits for the entity list's first row.
 * @param page - Playwright page.
 */
async function waitForRows(page: Page): Promise<void> {
  await expect(
    page.locator(`${TABLE_BODY} .MuiTableRow-root`).first()
  ).toBeVisible();
}

test("loads the Studies list with no QueryClient error", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/studies");
  await waitForRows(page);
  expect(errors.filter((error) => error.includes(NO_QUERY_CLIENT))).toEqual([]);
});

test("keeps each list's filter and sort across a switch", async ({ page }) => {
  await page.goto("/studies");
  await waitForRows(page);

  await page.getByRole("button", { name: /^Platform \(/ }).click();
  await page.getByRole("button", { name: /^BDC/ }).click();
  await page.keyboard.press("Escape");
  await getSortLabel(page, "Participants").click();
  await expectBdcFilterAndParticipantsSort(page);

  await switchTab(page, "Platforms", "/platforms");
  await getSortLabel(page, "Participants").click();
  await expect(getSortLabel(page, "Participants")).toHaveClass(/Mui-active/);

  await switchTab(page, "Studies", "/studies");
  await expectBdcFilterAndParticipantsSort(page);

  await switchTab(page, "Platforms", "/platforms");
  await expect(getSortLabel(page, "Participants")).toHaveClass(/Mui-active/);
});
