import { test, expect } from "@playwright/test";

test.describe("Routing and setup sidebar", () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem(
        "quiz-show-onboarding-v1",
        JSON.stringify({ done: true, seen: ["setup", "board", "question"] }),
      );
      localStorage.removeItem("quiz-show-game-state");
    });
  });

  test("redirects / to /setup when no active game is saved", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page).toHaveURL(/\/setup$/);
    await expect(
      page.getByRole("heading", { name: /YOUR GAME|СВОЯ ИГРА/i }),
    ).toBeVisible();
  });

  test("redirects / to /game when saved game phase is not setup", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      const players = [
        {
          name: "Alice",
          score: 0,
          key: "KeyA",
          keyDisplay: "A",
          customization: {
            avatar: "",
            frameStyle: "none",
            cardBg: "default",
            accessory: "none",
          },
        },
        {
          name: "Bob",
          score: 0,
          key: "KeyL",
          keyDisplay: "L",
          customization: {
            avatar: "",
            frameStyle: "none",
            cardBg: "default",
            accessory: "none",
          },
        },
      ];
      const boardCell = {
        type: "regular",
        played: false,
        value: 100,
        question: { text: "Q", answer: "A", textRu: "В", answerRu: "О" },
      };
      const board = Array(6)
        .fill(null)
        .map(() =>
          Array(5)
            .fill(null)
            .map(() => ({ ...boardCell })),
        );
      localStorage.setItem(
        "quiz-show-game-state",
        JSON.stringify({
          phase: "board",
          players,
          playerStats: [
            {
              correctAnswers: 0,
              incorrectAnswers: 0,
              riskyBets: 0,
              successfulRisks: 0,
              underdogCorrects: 0,
              biggestBet: 0,
            },
            {
              correctAnswers: 0,
              incorrectAnswers: 0,
              riskyBets: 0,
              successfulRisks: 0,
              underdogCorrects: 0,
              biggestBet: 0,
            },
          ],
          currentRound: 1,
          currentSelector: 0,
          boards: [board, board],
          topics: [Array(6).fill("Topic"), Array(6).fill("Topic")],
          topicsRu: [Array(6).fill("Тема"), Array(6).fill("Тема")],
          questionState: null,
          catInBagState: null,
          auctionState: null,
          finalRoundState: null,
          devMode: false,
          language: "en",
        }),
      );
    });

    await page.goto("/");
    await expect(page).toHaveURL(/\/game$/);
    await expect(page.getByRole("heading", { name: "Round 1" })).toBeVisible();
  });

  test("setup sidebar navigates between setup pages", async ({ page }) => {
    await page.goto("/setup");
    const isMobileViewport = (page.viewportSize()?.width ?? 1024) < 768;

    const clickSetupNav = async (label: string, href: string) => {
      if (isMobileViewport) {
        await page.getByRole("button", { name: "Toggle Sidebar" }).click();
        const dialog = page.getByRole("dialog");
        await expect(dialog).toBeVisible();
        await dialog.locator(`a[href="${href}"]`).evaluate((element) => {
          (element as HTMLAnchorElement).click();
        });
        return;
      }

      await page.getByRole("link", { name: label }).click();
    };

    await clickSetupNav("Shop", "/setup/shop");
    await expect(page).toHaveURL(/\/setup\/shop$/);

    await clickSetupNav("Statistics", "/setup/stats");
    await expect(page).toHaveURL(/\/setup\/stats$/);

    await clickSetupNav("Question Packages", "/setup/packages");
    await expect(page).toHaveURL(/\/setup\/packages$/);
  });
});
