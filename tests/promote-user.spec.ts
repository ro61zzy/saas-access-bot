import { test, expect } from "@playwright/test";

test("promote user", async ({ page }) => {
  await page.goto("http://localhost:3000/users");

  await expect(
    page.getByRole("cell", {
      name: "Admin",
    })
  ).toHaveCount(1);

  await page
    .getByRole("button", {
      name: "Promote",
    })
    .first()
    .click();

  await expect(
    page.getByRole("cell", {
      name: "Admin",
    })
  ).toHaveCount(2);
});