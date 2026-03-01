import { expect, test } from "@playwright/test";

test("root redirects to default locale home", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/zh-CN$/);
});

