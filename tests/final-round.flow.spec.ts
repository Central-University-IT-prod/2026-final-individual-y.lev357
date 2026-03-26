import { test, expect } from "@playwright/test";

async function seedFinalQuestionState(page: import("@playwright/test").Page) {
  await page.evaluate(() => {
    const players = [
      { name: "Alice", score: 1000, keyDisplay: "A", key: "a" },
      { name: "Bob", score: -500, keyDisplay: "L", key: "l" },
      { name: "Charlie", score: 2000, keyDisplay: "Space", key: " " },
    ];
    const state = {
      phase: "finalQuestion",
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
      finalRoundState: {
        topic: "Test Topic",
        topicRu: "Тестовая тема",
        question: {
          text: "Test Q",
          textRu: "Тест Q",
          answer: "Test A",
          answerRu: "Тест A",
        },
        subPhase: "ready",
        eligiblePlayers: [0, 2],
        currentPlayerIdx: 0,
        bets: { 0: 500, 2: 1000 },
        answers: {},
        timerEndTime: null,
      },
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

test.describe("Final Round flow", () => {
  test("sequence question display and timer", async ({ page }) => {
    await page.goto("/");
    await seedFinalQuestionState(page);
    await page.reload();
    await expect(
      page.getByText("Alice, press Ready when prepared"),
    ).toBeVisible();
    await expect(page.locator("text=/\\d+s/")).not.toBeVisible();
    await page.getByRole("button", { name: "Ready" }).click();
    const timerText = page.locator("text=/\\d+s/");
    await expect(timerText).toBeVisible();
    const timerContent = (await timerText.textContent()) || "";
    const match = timerContent.match(/(\d+)s/);
    const seconds = match ? parseInt(match[1]) : NaN;
    expect(seconds).toBeGreaterThan(50);
    await page.getByPlaceholder("Your answer...").fill("Alice Answer");
    await page.keyboard.press("Enter");
    await expect(page.getByText("Answer recorded!")).toBeVisible();
    await page.getByRole("button", { name: "Next Player" }).click();
    await expect(
      page.getByText("Charlie, press Ready when prepared"),
    ).toBeVisible();
    await page.getByRole("button", { name: "Ready" }).click();
    await page.getByPlaceholder("Your answer...").fill("Charlie Answer");
    await page.getByRole("button", { name: "Submit" }).click();
    await page.getByRole("button", { name: "Next Player" }).click();
    await expect(page.getByText("Correct answer")).toBeVisible();
  });

  test("reveal correct answer and results", async ({ page }) => {
    await page.goto("/");
    await seedFinalQuestionState(page);
    await page.reload();
    await page.getByRole("button", { name: "Ready" }).click();
    const correctAnswerText = await page
      .locator("text=/Answer: .*/")
      .textContent();
    const answer = correctAnswerText?.replace("Answer: ", "").trim() || "Mars";
    await page.getByPlaceholder("Your answer...").fill(answer);
    await page.keyboard.press("Enter");
    await page.getByRole("button", { name: "Next Player" }).click();
    await page.getByRole("button", { name: "Ready" }).click();
    await page.getByPlaceholder("Your answer...").fill("Wrong Answer");
    await page.keyboard.press("Enter");
    await page.getByRole("button", { name: "Next Player" }).click();
    await expect(
      page.getByRole("heading", { name: "Final Round" }),
    ).toBeVisible();
    await expect(page.getByText("Alice").first()).toBeVisible();
    await expect(page.getByText("Charlie")).toBeVisible();
    await page.getByRole("button", { name: "See Results" }).click();
    await expect(page.getByText("End Credits")).toBeVisible();
    await page.getByRole("button", { name: "Skip Credits" }).click();
    await expect(page.getByText("Game Over!")).toBeVisible();
    const winnerCard = page.locator(".glow-gold-strong");
    await expect(winnerCard.getByText("Alice")).toBeVisible();
    await expect(page.getByText("1500")).toBeVisible();
    await expect(page.getByText("1000")).toBeVisible();
  });
});
