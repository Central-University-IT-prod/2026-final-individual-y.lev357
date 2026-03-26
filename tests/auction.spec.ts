import { test, expect } from "@playwright/test";

test.describe("Auction Core Feature", () => {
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

    await page.getByTestId("settings-toggle").click();
    await page.getByTestId("settings-devmode-toggle").click();

    // Inject state to ensure there is an Auction question
    await page.evaluate(() => {
      function findAuctionCell(
        board: Array<Array<{ type: string; played: boolean; value: number }>>,
      ): { row: number; col: number } | null {
        for (let row = 0; row < 6; row++) {
          for (let col = 0; col < 5; col++) {
            if (board[row][col].type === "auction") return { row, col };
          }
        }
        return null;
      }

      const state = JSON.parse(
        localStorage.getItem("quiz-show-game-state") || "{}",
      );
      state.players[0].score = 1000;
      state.players[1].score = 1000;
      state.players[2].score = 1000;
      const found = findAuctionCell(state.boards[0]);
      const target = found ?? { row: 0, col: 1 };
      state.boards[0][target.row][target.col].type = "auction";
      state.boards[0][target.row][target.col].played = false;
      state.boards[0][target.row][target.col].value = 100;

      localStorage.setItem("quiz-show-game-state", JSON.stringify(state));
    });
    await page.reload();
  });

  test("should indicate special question type (Auction)", async ({ page }) => {
    const auctionCell = page
      .locator("button")
      .filter({ hasText: "🔨" })
      .first();
    await expect(auctionCell).toBeVisible();
    await auctionCell.click();

    await expect(page.getByText("Auction!", { exact: true })).toBeVisible();
  });

  test("bidding mechanism implementation (upward rule, pass)", async ({
    page,
  }) => {
    const auctionCell = page
      .locator("button")
      .filter({ hasText: "🔨" })
      .first();
    await auctionCell.click();

    // Alice starts as highest bidder (selector) with board value (100).
    // It's Bob's turn.
    await expect(page.getByText("Bob's turn")).toBeVisible();

    // Bob goes All In (1000)
    await page.getByRole("button", { name: /All In/i }).click();

    await expect(page.getByText("Current highest bid")).toBeVisible();
    await expect(page.getByText("1000")).toBeVisible();
    await expect(page.getByText("by Bob")).toBeVisible();

    // Charlie's turn. He cannot outbid 1000 (his score is 1000, needs 1001).
    // So he sees "Auto-passing" and "Continue" button.
    await expect(
      page.getByText(/Charlie cannot meet the minimum bid/),
    ).toBeVisible();
    await page.getByRole("button", { name: "Continue" }).click();

    // Alice's turn. She cannot outbid 1000 (score 1000, needs 1001).
    await expect(
      page.getByText(/Alice cannot meet the minimum bid/),
    ).toBeVisible();
    await page.getByRole("button", { name: "Continue" }).click();

    // Bob wins, transitions to answering
    await expect(page.getByText("Bob answers for 1000 pts")).toBeVisible();
  });

  test("automatic transition if only one player can bid", async ({ page }) => {
    // Set all scores low. Selector should still be able to play.
    await page.evaluate(() => {
      const state = JSON.parse(
        localStorage.getItem("quiz-show-game-state") || "{}",
      );
      state.players[0].score = 50;
      state.players[1].score = 50;
      state.players[2].score = 50;
      localStorage.setItem("quiz-show-game-state", JSON.stringify(state));
    });
    await page.reload();

    const auctionCell = page
      .locator("button")
      .filter({ hasText: "🔨" })
      .first();
    await auctionCell.click();

    // Should skip bidding and show Alice (selector) answering.
    await expect(page.getByText(/Alice answers for/)).toBeVisible();
  });

  test("process answer and update points in Auction", async ({ page }) => {
    const auctionCell = page
      .locator("button")
      .filter({ hasText: "🔨" })
      .first();
    await auctionCell.click();

    // Bob goes All In (1000)
    await page.getByRole("button", { name: /All In/i }).click();

    // Charlie and Alice pass (they must auto-pass)
    await expect(
      page.getByText(/Charlie cannot meet the minimum bid/),
    ).toBeVisible();
    await page.getByRole("button", { name: "Continue" }).click(); // Charlie
    await expect(
      page.getByText(/Alice cannot meet the minimum bid/),
    ).toBeVisible();
    await page.getByRole("button", { name: "Continue" }).click(); // Alice

    // Bob answers
    const answerText = await page.locator("text=/Answer: .*/").textContent();
    const correctAnswer = answerText?.replace("Answer: ", "").trim() || "Mars";

    await page.getByPlaceholder("Your answer...").fill(correctAnswer);
    await page.keyboard.press("Enter");

    await expect(page.getByText("✓ Correct! +1000 pts")).toBeVisible();
    await page.getByRole("button", { name: "Continue" }).click();

    // Bob should have 2000 pts (1000 + 1000)
    const bobScoreInput = page.locator('input[type="number"]').nth(1);
    await expect(bobScoreInput).toHaveValue("2000");
  });
});
