import { test, expect } from "@playwright/test";

test("invite a new user", async ({ page }) => {
  await page.goto("http://localhost:3000/users");

  await page.getByPlaceholder("Name").fill("Alice");

  await page
    .getByPlaceholder("Email")
    .fill("alice@test.com");

  await page
    .getByRole("button", {
      name: "Invite User",
    })
    .click();

  await expect(
    page.getByRole("cell", {
      name: "Alice",
      exact: true,
    })
  ).toBeVisible();

  await expect(
    page.getByRole("cell", {
      name: "alice@test.com",
    })
  ).toBeVisible();
});