import { test, expect } from "@playwright/test";

test("disable user", async ({ page }) => {
  await page.goto("http://localhost:3000/users");

  await page
    .getByRole("button", {
      name: "Disable",
    })
    .first()
    .click();

  await expect(
    page.getByRole("cell", {
      name: "Disabled",
    })
  ).toHaveCount(1);
});