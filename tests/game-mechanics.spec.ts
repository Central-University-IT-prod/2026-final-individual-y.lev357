import { test, expect } from "@playwright/test";

const ANSWER_INPUT_PLACEHOLDER = "Type your answer...";

async function closeSettingsIfOpen(page: import("@playwright/test").Page) {
  const languageToggle = page.getByTestId("settings-language-toggle");
  if (await languageToggle.isVisible()) {
    await page.keyboard.press("Escape");
  }
}

test.describe("Game Mechanics and Round Transitions", () => {
  test.beforeEach(async ({ page }) => {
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
    await expect(page.locator("h2")).toContainText("Round 1");
  });

  test("should display scores and answer keys for each player", async ({
    page,
  }) => {
    await expect(page.getByText("Alice", { exact: true })).toBeVisible();
    await expect(page.getByText("0", { exact: true }).first()).toBeVisible();
    await expect(page.getByText("Key: A")).toBeVisible();
    await expect(page.getByText("Key: L")).toBeVisible();
    await expect(page.getByText("Key: Space")).toBeVisible();
  });

  test("should have a 6x5 board with correct values for Round 1", async ({
    page,
  }) => {
    const topics = page.locator("tbody tr td:first-child");
    await expect(topics).toHaveCount(6);
    const rows = page.locator("tbody tr");
    for (let i = 0; i < 6; i++) {
      const cells = rows.nth(i).locator("button");
      await expect(cells).toHaveCount(5);
      const values = ["100", "200", "300", "400", "500"];
      for (let j = 0; j < 5; j++) {
        await expect(cells.nth(j)).toHaveText(values[j]);
      }
    }
  });

  test("played questions should become unavailable", async ({ page }) => {
    await page.getByTestId("settings-toggle").click();
    await page.getByTestId("settings-devmode-toggle").click();
    await closeSettingsIfOpen(page);

    const cell = page.locator("button").filter({ hasText: /^100$/ }).first();
    await cell.click();

    await expect(page.getByText("Press your key to answer!")).toBeVisible();

    const answerText = await page.locator("text=/Answer: .*/").textContent();
    const correctAnswer = answerText?.replace("Answer: ", "").trim() || "Mars";

    await page.keyboard.press("a");
    await expect(page.getByPlaceholder("Your answer...")).toBeVisible();
    await page.getByPlaceholder("Your answer...").fill(correctAnswer);
    await page.keyboard.press("Enter");

    await expect(page.getByRole("button", { name: "Continue" })).toBeVisible();
    await page.getByRole("button", { name: "Continue" }).click();

    await expect(page.locator("h2")).toContainText("Round 1");

    // Wait for board animation/transition
    await page.waitForTimeout(500);

    // Feature: Played questions disappear/become unavailable
    // Check if the cell we clicked is gone. We re-select to avoid stale locators.
    const cellsAfter = page.locator("button").filter({ hasText: /^100$/ });
    const count = await cellsAfter.count();
    // Since there are 6 rows, there were 6 buttons with '100'. Now there should be 5.
    expect(count).toBe(5);
  });

  test("should indicate current selector and update based on correct answer", async ({
    page,
  }) => {
    await page.getByTestId("settings-toggle").click();
    await page.getByTestId("settings-devmode-toggle").click();
    await closeSettingsIfOpen(page);
    await expect(page.getByText("Alice is selecting a question")).toBeVisible();

    await page.locator("button").filter({ hasText: /^100$/ }).first().click();

    const answerText = await page.locator("text=/Answer: .*/").textContent();
    const correctAnswer = answerText?.replace("Answer: ", "").trim() || "Mars";

    await expect(page.getByText("Press your key to answer!")).toBeVisible();
    await page.keyboard.press("l");

    await expect(page.getByPlaceholder(ANSWER_INPUT_PLACEHOLDER)).toBeVisible();
    await page.getByPlaceholder(ANSWER_INPUT_PLACEHOLDER).fill(correctAnswer);
    await page.keyboard.press("Enter");
    await page.getByRole("button", { name: "Continue" }).click();

    await expect(page.getByText("Bob is selecting a question")).toBeVisible();
  });

  test("round transitions: completion screen and proceeding to Round 2", async ({
    page,
  }) => {
    await page.evaluate(() => {
      const state = JSON.parse(
        localStorage.getItem("quiz-show-game-state") || "{}",
      );
      state.boards[0] = state.boards[0].map((row) =>
        row.map((cell) => ({ ...cell, played: true })),
      );
      state.players[0].score = 500;
      state.players[1].score = 100;
      state.players[2].score = 300;
      state.phase = "roundSummary";
      state.currentRound = 1;
      localStorage.setItem("quiz-show-game-state", JSON.stringify(state));
    });

    await page.reload();

    await expect(page.locator("h2")).toHaveText("Round 1 Complete");
    await expect(page.getByText("500", { exact: true })).toBeVisible();
    await expect(page.getByText("100", { exact: true })).toBeVisible();
    await expect(page.getByText("300", { exact: true })).toBeVisible();

    await page.getByRole("button", { name: "Start Round 2" }).click();
    await expect(page.locator("h2")).toHaveText("Round 2");
    await expect(page.getByText("Bob is selecting a question")).toBeVisible();
    await expect(
      page.locator("button").filter({ hasText: /^200$/ }).first(),
    ).toBeVisible();
  });

  test("game state should be restored after page refresh", async ({ page }) => {
    await page.locator("button").filter({ hasText: /^100$/ }).first().click();
    await expect(page.getByText("Press your key to answer!")).toBeVisible();

    await page.keyboard.press("a");
    await expect(page.getByPlaceholder(ANSWER_INPUT_PLACEHOLDER)).toBeVisible();
    await page.getByPlaceholder(ANSWER_INPUT_PLACEHOLDER).fill("Wrong1");
    await page.keyboard.press("Enter");

    await expect(
      page.getByText("Incorrect! Others can still answer."),
    ).toBeVisible();
    await page.keyboard.press("l");
    await expect(page.getByPlaceholder(ANSWER_INPUT_PLACEHOLDER)).toBeVisible();
    await page.getByPlaceholder(ANSWER_INPUT_PLACEHOLDER).fill("Wrong2");
    await page.keyboard.press("Enter");

    await expect(
      page.getByText("Incorrect! Others can still answer."),
    ).toBeVisible();
    await page.keyboard.press(" ");
    await expect(page.getByPlaceholder(ANSWER_INPUT_PLACEHOLDER)).toBeVisible();
    await page.getByPlaceholder(ANSWER_INPUT_PLACEHOLDER).fill("Wrong3");
    await page.keyboard.press("Enter");

    await expect(page.getByText("No correct answer")).toBeVisible();
    await page.reload();
    await expect(page.getByText("No correct answer")).toBeVisible();

    await page.getByRole("button", { name: "Continue" }).click();
    const player1Panel = page.locator(".player-1-border");
    await expect(player1Panel.getByText("-100", { exact: true })).toBeVisible();
  });
});
