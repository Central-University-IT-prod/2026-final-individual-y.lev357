import { test, expect } from "@playwright/test";

const FINAL_ROUND_LABEL = "Final Round";

async function seedRoundSummary(page: import("@playwright/test").Page) {
  await page.evaluate(() => {
    const players = [
      { name: "Alice", score: 1000, keyDisplay: "A", key: "a" },
      { name: "Bob", score: -500, keyDisplay: "L", key: "l" },
      { name: "Charlie", score: 2000, keyDisplay: "Space", key: " " },
    ];
    const state = {
      phase: "roundSummary",
      currentRound: 2,
      players: players.map((p) => ({ ...p, stats: {} })),
      playerStats: [{}, {}, {}],
      currentSelector: 0,
      language: "en",
      theme: "dark",
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      boards: [] as any,
      topics: ["T1", "T2"],
      topicsRu: ["Т1", "Т2"],
      devMode: true,
    };
    for (let i = 0; i < 2; i++) {
      state.boards[i] = Array(6)
        .fill(0)
        .map(() =>
          Array(5)
            .fill(0)
            .map(() => ({ played: true, type: "regular" })),
        );
    }
    localStorage.setItem("quiz-show-game-state", JSON.stringify(state));
    localStorage.setItem(
      "quiz-show-onboarding-v1",
      JSON.stringify({ done: true, seen: [] }),
    );
  });
}

test.describe("Final Round Core Feature", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() =>
      localStorage.setItem(
        "quiz-show-onboarding-v1",
        JSON.stringify({ done: true, seen: [] }),
      ),
    );
    await page.reload();
    const inputs = page.getByPlaceholder("Enter name...");
    await inputs.nth(0).fill("Alice");
    await inputs.nth(1).fill("Bob");
    await inputs.nth(2).fill("Charlie");
    await page.getByRole("button", { name: "Start Game" }).click();
    await seedRoundSummary(page);
    await page.reload();
  });

  test("filter players (only positive scores participate)", async ({
    page,
  }) => {
    await page.getByRole("button", { name: FINAL_ROUND_LABEL }).click();
    await expect(
      page.getByRole("heading", { name: FINAL_ROUND_LABEL }),
    ).toBeVisible();
    const eligibleList = await page
      .getByText("Eligible players:")
      .textContent();
    expect(eligibleList).toContain("Alice");
    expect(eligibleList).toContain("Charlie");
    expect(eligibleList).not.toContain("Bob");
  });

  test("announce round topic", async ({ page }) => {
    await page.getByRole("button", { name: FINAL_ROUND_LABEL }).click();
    const topicPanel = page.locator(".bg-card").filter({ hasText: "Topic" });
    await expect(topicPanel).toBeVisible();
    const topicText = await topicPanel.locator("p.text-gold").textContent();
    expect(topicText?.length).toBeGreaterThan(0);
  });

  test("secret betting mechanism", async ({ page }) => {
    await page.getByRole("button", { name: FINAL_ROUND_LABEL }).click();
    await page.getByRole("button", { name: "Begin Betting" }).click();
    await expect(page.getByText("Alice, place your secret bet")).toBeVisible();
    await expect(page.getByText("Others, please look away!")).toBeVisible();
    const betInput = page.getByTestId("bet-input");
    await betInput.fill("500");
    await page.getByRole("button", { name: "Confirm Bet" }).click();
    await expect(
      page.getByText("Charlie, place your secret bet"),
    ).toBeVisible();
    await betInput.fill("1000");
    await page.getByRole("button", { name: "Confirm Bet" }).click();
    await expect(
      page.getByText("Alice, press Ready when prepared"),
    ).toBeVisible();
  });
});
