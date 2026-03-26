import { test, expect } from "@playwright/test";

test.describe("Preloaded Content", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => {
      localStorage.setItem(
        "quiz-show-onboarding-v1",
        JSON.stringify({ done: true, seen: [] }),
      );
    });
    await page.reload();
    // Start game with default names to reach the board
    const inputs = page.getByPlaceholder("Enter name...");
    await inputs.nth(0).fill("Player 1");
    await inputs.nth(1).fill("Player 2");
    await inputs.nth(2).fill("Player 3");
    await page.getByRole("button", { name: "Start Game" }).click();
  });

  test("should have 6 topics and 5 question values in Round 1", async ({
    page,
  }) => {
    const topics = page.locator("tbody tr td:first-child");
    await expect(topics).toHaveCount(6);

    const firstRowValues = page.locator("tbody tr").first().locator("button");
    await expect(firstRowValues).toHaveCount(5);

    // Check Round 1 values: 100, 200, 300, 400, 500
    const values = ["100", "200", "300", "400", "500"];
    for (let i = 0; i < 5; i++) {
      await expect(firstRowValues.nth(i)).toHaveText(values[i]);
    }
  });

  test("should have meaningful topic names (not random strings)", async ({
    page,
  }) => {
    const topics = await page
      .locator("tbody tr td:first-child")
      .allTextContents();
    for (const topic of topics) {
      expect(topic.length).toBeGreaterThan(2);
      // Check if it's not just a random string of nonsense (basic check)
      expect(topic).toMatch(/^[A-Z][a-z]+( [A-Z][a-z]+)*$/);
    }
  });

  test("should have unique topics in Round 1", async ({ page }) => {
    const topics = await page
      .locator("tbody tr td:first-child")
      .allTextContents();
    const uniqueTopics = new Set(topics);
    expect(uniqueTopics.size).toBe(6);
  });

  test("should show correct round number", async ({ page }) => {
    await expect(page.locator("h2")).toHaveText("Round 1");
  });

  test("should have different values and topics in Round 2", async ({
    page,
  }) => {
    // We'll use page.evaluate to skip Round 1 by marking all questions played
    await page.evaluate(() => {
      const STORAGE_KEY = "quiz-show-game-state";
      const stateStr = localStorage.getItem(STORAGE_KEY);
      if (stateStr) {
        const state = JSON.parse(stateStr);
        state.boards[0] = state.boards[0].map((row) =>
          row.map((cell) => ({ ...cell, played: true })),
        );
        state.phase = "roundSummary";
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      }
    });

    await page.reload();

    // Should be in Round Summary
    await page.getByRole("button", { name: "Start Round 2" }).click();

    await expect(page.locator("h2")).toHaveText("Round 2");

    const r2Topics = await page
      .locator("tbody tr td:first-child")
      .allTextContents();
    expect(r2Topics).toHaveLength(6);

    const r1Topics = [
      "Space",
      "World Capitals",
      "Classic Movies",
      "Inventions",
      "Animals",
      "Music",
    ];
    for (const topic of r2Topics) {
      expect(r1Topics).not.toContain(topic);
    }

    // Check Round 2 values: 200, 400, 600, 800, 1000
    const firstRowValues = page.locator("tbody tr").first().locator("button");
    const values = ["200", "400", "600", "800", "1000"];
    for (let i = 0; i < 5; i++) {
      await expect(firstRowValues.nth(i)).toHaveText(values[i]);
    }
  });

  test("should eventually reach the final round", async ({ page }) => {
    // Skip to Round 2, then skip Round 2
    await page.evaluate(() => {
      const STORAGE_KEY = "quiz-show-game-state";
      const stateStr = localStorage.getItem(STORAGE_KEY);
      if (stateStr) {
        const state = JSON.parse(stateStr);
        state.boards[0] = state.boards[0].map((row) =>
          row.map((cell) => ({ ...cell, played: true })),
        );
        state.boards[1] = state.boards[1].map((row) =>
          row.map((cell) => ({ ...cell, played: true })),
        );
        state.currentRound = 2;
        state.phase = "roundSummary";
        // Ensure at least one player has a positive score to participate in final
        state.players[0].score = 1000;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      }
    });

    await page.reload();

    // Proceed through transitions
    if (await page.getByRole("button", { name: "Start Round 2" }).isVisible()) {
      await page.getByRole("button", { name: "Start Round 2" }).click();
    }

    await page.getByRole("button", { name: "Final Round" }).click();
    await expect(
      page.getByRole("heading", { name: "Final Round" }),
    ).toBeVisible();
    await expect(page.getByText("Topic")).toBeVisible();
  });
});
