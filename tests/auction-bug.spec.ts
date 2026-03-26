import { test, expect } from "@playwright/test";

test.describe("Auction Bug Reproduction", () => {
  test("should NOT get stuck if only one player can bid initially", async ({
    page,
  }) => {
    await page.goto("/");
    await page.evaluate(() => {
      localStorage.setItem(
        "quiz-show-onboarding-v1",
        JSON.stringify({ done: true, seen: [] }),
      );
    });
    await page.reload();
    const inputs = page.getByPlaceholder("Enter name...");
    await inputs.nth(0).fill("Alice"); // High score player
    await inputs.nth(1).fill("Bob"); // Low score player
    await inputs.nth(2).fill("Charlie"); // Low score player
    await page.getByRole("button", { name: "Start Game" }).click();

    // Use Dev Mode to find an auction question
    await page.getByTestId("settings-toggle").click();
    await page.getByTestId("settings-devmode-toggle").click();

    // Manually set Alice's score high and others low if needed, but let's see if we can trigger it naturally.
    // Actually, we can just use set state to force the scenario.
    await page.evaluate(() => {
      const state = JSON.parse(
        localStorage.getItem("quiz-show-game-state") || "{}",
      );
      state.players[0].score = 1000;
      state.players[1].score = 50;
      state.players[2].score = 50;
      // Find an auction cell in Round 1
      let found = false;
      for (let r = 0; r < 6; r++) {
        for (let c = 0; c < 5; c++) {
          if (state.boards[0][r][c].type === "auction") {
            state.boards[0][r][c].played = false; // Ensure it's playable
            found = true;
            break;
          }
        }
        if (found) break;
      }
      localStorage.setItem("quiz-show-game-state", JSON.stringify(state));
    });
    await page.reload();

    // Click the auction question (we know it's there because we forced it or we'll find it)
    const auctionCell = page
      .locator("button")
      .filter({ hasText: "🔨" })
      .first();
    await expect(auctionCell).toBeVisible();
    await auctionCell.click();

    // It should transition to Auction view
    await expect(page.getByText("Auction!", { exact: true })).toBeVisible();

    // If bug exists, it might be stuck here with no inputs if Alice is the only one who can bid
    // and she's already the highest bidder.
    // We expect it to either show Alice answering or show a way to proceed.
    // According to our theory, it might be showing nothing because canBid is false.

    // Wait a bit to see if it's stuck
    await page.waitForTimeout(1000);

    const questionText = page.locator(".bg-card p").nth(0);
    // If it's in answering phase, question text should be visible
    const isAnswering = await questionText.isVisible();

    const biddingPanel = page.getByText("Current highest bid");
    const isBidding = await biddingPanel.isVisible();

    if (isBidding) {
      console.log("Stuck in bidding phase?");
      // Check if any buttons are visible
      const buttons = page.locator("button");
      const buttonCount = await buttons.count();
      console.log("Button count in bidding:", buttonCount);
      // Expected buttons: "Bid", "All In", "Pass" OR "Continue" IF it's someone's turn.
      // But if it's Alice's turn and she's highest bidder, canBid is false.
    }

    expect(isAnswering || isBidding).toBeTruthy();
    if (isBidding) {
      // It should at least show some interaction
      const hasInteraction = await page
        .getByRole("button", { name: /Bid|Pass|Continue/ })
        .isVisible();
      expect(hasInteraction).toBeTruthy();
    }
  });
});
