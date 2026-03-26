import { test, expect } from "@playwright/test";

async function startGame(page: import("@playwright/test").Page) {
  await page.goto("/");
  await page.evaluate(() => {
    localStorage.setItem(
      "quiz-show-onboarding-v1",
      JSON.stringify({ done: true, seen: ["setup", "board", "question"] }),
    );
  });
  await page.reload();
  const inputs = page.getByPlaceholder("Enter name...");
  await inputs.nth(0).fill("Alice");
  await inputs.nth(1).fill("Bob");
  await inputs.nth(2).fill("Charlie");
  await page.getByRole("button", { name: "Start Game" }).click();
}

test.describe("Question media support", () => {
  test("renders image media on regular question without horizontal overflow", async ({
    page,
  }) => {
    await startGame(page);

    await page.evaluate(() => {
      const key = "quiz-show-game-state";
      const state = JSON.parse(localStorage.getItem(key) || "{}");
      state.boards[0][0][0].type = "regular";
      state.boards[0][0][0].question.media = {
        type: "image",
        src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
        alt: "Lake and mountains",
      };
      localStorage.setItem(key, JSON.stringify(state));
    });

    await page.reload();
    await page
      .locator("button")
      .filter({ hasText: /^(100|200|300|400|500)$/ })
      .first()
      .click();

    const media = page.locator('img[alt="Lake and mountains"]');
    await expect(media).toBeVisible();

    const hasOverflow = await page.evaluate(() => {
      const doc = document.documentElement;
      return doc.scrollWidth > doc.clientWidth + 1;
    });
    expect(hasOverflow).toBe(false);
  });

  test("renders video media in final question with controls", async ({
    page,
  }) => {
    await startGame(page);

    await page.evaluate(() => {
      const key = "quiz-show-game-state";
      const state = JSON.parse(localStorage.getItem(key) || "{}");
      state.phase = "finalQuestion";
      state.finalRoundState = {
        topic: "Media",
        topicRu: "Медиа",
        question: {
          text: "Watch this video",
          textRu: "Посмотрите это видео",
          answer: "Test",
          answerRu: "Тест",
          media: {
            type: "video",
            src: "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
          },
        },
        subPhase: "answering",
        eligiblePlayers: [0],
        currentPlayerIdx: 0,
        bets: { 0: 1 },
        answers: {},
        timerEndTime: Date.now() + 60000,
      };
      localStorage.setItem(key, JSON.stringify(state));
    });

    await page.reload();

    const video = page.locator("video").first();
    await expect(video).toBeVisible();
    await expect(video).toHaveAttribute("controls", "");
  });
});
