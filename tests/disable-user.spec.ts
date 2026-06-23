import { test, expect } from "@playwright/test";

test("disable user", async ({ page }) => {
  await page.goto("http://localhost:3000/users");

  const roseRow = page.getByRole("row").filter({
    has: page.getByText("Rose"),
  });

  await roseRow
    .getByRole("button", {
      name: "Disable",
    })
    .click();

  await expect(
    roseRow.getByText("Disabled")
  ).toBeVisible();
});