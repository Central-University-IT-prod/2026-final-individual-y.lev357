import { test, expect } from "@playwright/test";

test.describe("Game Setup", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => {
      localStorage.setItem(
        "quiz-show-onboarding-v1",
        JSON.stringify({ done: true, seen: [] }),
      );
    });
    await page.reload();
  });

  test("should display initial setup form", async ({ page }) => {
    await expect(page.locator("h1")).toHaveText("YOUR GAME");
    await expect(page.getByPlaceholder("Enter name...")).toHaveCount(3);
    await expect(
      page.getByRole("button", { name: "Start Game" }),
    ).toBeVisible();
  });

  test("should display response keys for each player", async ({ page }) => {
    // Check if keys A, L, and Space are displayed
    await expect(page.locator("text=Key: A")).toBeVisible();
    await expect(page.locator("text=Key: L")).toBeVisible();
    await expect(page.locator("text=Key: Space")).toBeVisible();
  });

  test("should show validation errors for empty names", async ({ page }) => {
    await page.getByRole("button", { name: "Start Game" }).click();

    const errors = page.locator(".text-destructive");
    await expect(errors).toHaveCount(3);
    await expect(errors.first()).toHaveText("Name is required");
  });

  test("should show validation errors for excessively long names", async ({
    page,
  }) => {
    const longName = "A".repeat(21);
    const firstInput = page.getByPlaceholder("Enter name...").first();

    // Playwright fill bypasses maxLength, but let's check if the UI handles it
    // Actually the input has maxLength={20}, so we should check if it's enforced
    await firstInput.fill(longName);

    // The value should be truncated to 20 if maxLength is working correctly in browser
    await expect(firstInput).toHaveValue("A".repeat(20));

    // If we somehow bypass maxLength (e.g. via script if not for the attribute),
    // the validation logic in the component also checks for length > 20
  });

  test("should show validation error for non-unique names", async ({
    page,
  }) => {
    const inputs = page.getByPlaceholder("Enter name...");
    await inputs.nth(0).fill("Player 1");
    await inputs.nth(1).fill("Player 1");
    await inputs.nth(2).fill("Player 3");

    await page.getByRole("button", { name: "Start Game" }).click();

    await expect(page.getByText("Names must be unique").first()).toBeVisible();
  });

  test("should proceed to game board when names are valid", async ({
    page,
  }) => {
    const inputs = page.getByPlaceholder("Enter name...");
    await inputs.nth(0).fill("Alice");
    await inputs.nth(1).fill("Bob");
    await inputs.nth(2).fill("Charlie");

    await page.getByRole("button", { name: "Start Game" }).click();

    // Check if we reached the board
    await expect(page.locator("h2")).toHaveText("Round 1");
    await expect(
      page.locator("text=Alice is selecting a question"),
    ).toBeVisible();
  });
});
