import { expect, test } from "@playwright/test";

import {
  SearchButtonSelector,
  SearchSelector,
} from "../../libs/searchSelectors";

test("does not open the search hidden with the header", async ({ page }) => {
  await page.goto("/zen-mode/lesson/");
  await expect(page.locator(SearchButtonSelector)).toBeEnabled();

  await page.keyboard.press("Control+k");
  await expect(
    page.locator(SearchSelector).locator("dialog[open]")
  ).toHaveCount(0);

  await page
    .getByRole("link", { name: "Switch to normal mode" })
    .first()
    .click();
  await expect(page).toHaveURL("/lesson");
});

test("opens the search with the keyboard when the header is displayed", async ({
  page,
}) => {
  await page.goto("/lesson/");
  await expect(page.locator(SearchButtonSelector)).toBeEnabled();

  await page.keyboard.press("Control+k");
  await expect(page.getByRole("dialog", { name: "Search" })).toBeVisible();
});
