import { test, expect } from "@playwright/test";

async function closeSettingsIfOpen(page: import("@playwright/test").Page) {
  const languageToggle = page.getByTestId("settings-language-toggle");
  if (await languageToggle.isVisible()) {
    await page.keyboard.press("Escape");
  }
}

test.describe("Fuzzy Answer Pronunciation", () => {
  test("should show correct spelling for fuzzy matches", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => {
      localStorage.setItem(
        "quiz-show-onboarding-v1",
        JSON.stringify({ done: true, seen: [] }),
      );
    });
    await page.reload();
    const inputs = page.getByPlaceholder("Enter name...");
    await inputs.nth(0).fill("Alice");
    await inputs.nth(1).fill("Bob");
    await inputs.nth(2).fill("Charlie");
    await page.getByRole("button", { name: "Start Game" }).click();

    // Enable Dev Mode to see answer
    await page.getByTestId("settings-toggle").click();
    await page.getByTestId("settings-devmode-toggle").click();
    await closeSettingsIfOpen(page);

    // Select a regular question
    await page
      .locator("button")
      .filter({ hasText: /^(100|200|300|400|500)$/ })
      .first()
      .click();

    const answerText = await page.locator("text=/Answer: .*/").textContent();
    const correctAnswer = answerText?.replace("Answer: ", "").trim() || "Mars";

    // Make a slightly incorrect version (fuzzy match)
    // If it's "Mars", use "Marss". If it's long, change one char.
    const fuzzyAnswer =
      correctAnswer.length > 5
        ? correctAnswer.substring(0, correctAnswer.length - 1)
        : correctAnswer + "s";

    await page.keyboard.press("a");
    await page.getByPlaceholder("Type your answer...").fill(fuzzyAnswer);
    await page.keyboard.press("Enter");

    await expect(page.getByText("✓ Correct!")).toBeVisible();
    // Check if "Correct spelling: ..." is visible
    const hint = page.locator('p:has-text("Correct spelling:")');
    await expect(hint).toBeVisible();
    await expect(hint).toContainText(correctAnswer);
  });
});
