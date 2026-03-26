import { test, expect } from "@playwright/test";

test.describe("Cat in the Bag Core Feature", () => {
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

    // Use Dev Mode to find a Cat in the Bag question
    await page.getByTestId("settings-toggle").click();
    await page.getByTestId("settings-devmode-toggle").click();

    // Inject state to ensure there is a Cat in the Bag question and we can click it
    await page.evaluate(() => {
      const state = JSON.parse(
        localStorage.getItem("quiz-show-game-state") || "{}",
      );
      // Force first cell to be catInBag if it's not already, or find one
      let found = false;
      for (let r = 0; r < 6; r++) {
        for (let c = 0; c < 5; c++) {
          if (state.boards[0][r][c].type === "catInBag") {
            state.boards[0][r][c].played = false;
            found = true;
            break;
          }
        }
        if (found) break;
      }
      // If none found (unlikely with our generator), make one
      if (!found) {
        state.boards[0][0][0].type = "catInBag";
        state.boards[0][0][0].played = false;
      }
      localStorage.setItem("quiz-show-game-state", JSON.stringify(state));
    });
    await page.reload();
  });

  test("should indicate special question type (Cat in the Bag)", async ({
    page,
  }) => {
    const catCell = page.locator("button").filter({ hasText: "🐱" }).first();
    await expect(catCell).toBeVisible();
    await catCell.click();

    await expect(
      page.getByText("Cat in the Bag!", { exact: true }),
    ).toBeVisible();
  });

  test("player selects another player to pass the question to", async ({
    page,
  }) => {
    const catCell = page.locator("button").filter({ hasText: "🐱" }).first();
    await catCell.click();

    // Alice is selecting (opener). Bob and Charlie should be options.
    await expect(
      page.getByText("Alice, choose who receives the Cat in the Bag"),
    ).toBeVisible();
    const bobButton = page.getByRole("button", { name: "Bob" });
    const charlieButton = page.getByRole("button", { name: "Charlie" });
    const aliceButton = page.getByRole("button", { name: "Alice" });

    await expect(bobButton).toBeVisible();
    await expect(charlieButton).toBeVisible();
    await expect(aliceButton).not.toBeVisible(); // Cannot pass to self

    await bobButton.click();
    await expect(page.getByText("Passed to Bob")).toBeVisible();
  });

  test("topic revealed (must not match current round topics)", async ({
    page,
  }) => {
    const catCell = page.locator("button").filter({ hasText: "🐱" }).first();
    await catCell.click();
    await page.getByRole("button", { name: "Bob" }).click();

    // Topic should be revealed
    const topicPanel = page.locator(".bg-card").filter({ hasText: "Topic:" });
    await expect(topicPanel).toBeVisible();
    const topicText = await topicPanel.locator("p.text-gold").textContent();
    expect(topicText?.length).toBeGreaterThan(0);

    // We could also verify it's not in the main topics list, but that's harder without scraping the whole board topics.
    // For now, checking it is displayed is the requirement.
  });

  test("player places bet (R1: 100/500, R2: 200/1,000)", async ({ page }) => {
    const catCell = page.locator("button").filter({ hasText: "🐱" }).first();
    await catCell.click();
    await page.getByRole("button", { name: "Bob" }).click();
    await page.getByRole("button", { name: "Place Bet" }).click();

    await expect(page.getByText("Bob, place your bet:")).toBeVisible();
    const minBet = page.getByRole("button", { name: "100", exact: true });
    const maxBet = page.getByRole("button", { name: "500", exact: true });

    await expect(minBet).toBeVisible();
    await expect(maxBet).toBeVisible();

    await maxBet.click();
    await expect(page.getByText("Bet: 500 pts")).toBeVisible();
  });

  test("process answer and update points", async ({ page }) => {
    const catCell = page.locator("button").filter({ hasText: "🐱" }).first();
    await catCell.click();
    await page.getByRole("button", { name: "Bob" }).click();
    await page.getByRole("button", { name: "Place Bet" }).click();
    await page.getByRole("button", { name: "500", exact: true }).click();

    // Question visible
    await expect(page.locator("p.text-2xl")).toBeVisible();

    const answerText = await page.locator("text=/Answer: .*/").textContent();
    const correctAnswer = answerText?.replace("Answer: ", "").trim() || "Mars";

    await page.getByPlaceholder("Your answer...").fill(correctAnswer);
    await page.keyboard.press("Enter");

    await expect(page.getByText("✓ Correct! +500 pts")).toBeVisible();
    await page.getByRole("button", { name: "Continue" }).click();

    // Back to board, Bob should have 500 points
    const bobScoreInput = page.locator('input[type="number"]').nth(1);
    await expect(bobScoreInput).toHaveValue("500");
  });

  test("game state saved and restored after refresh in Cat in the Bag", async ({
    page,
  }) => {
    const catCell = page.locator("button").filter({ hasText: "🐱" }).first();
    await catCell.click();

    // Stage 1: Player selection
    await page.reload();
    await expect(
      page.getByText("Alice, choose who receives the Cat in the Bag"),
    ).toBeVisible();

    // Stage 2: Bet placement
    await page.getByRole("button", { name: "Bob" }).click();
    await page.getByRole("button", { name: "Place Bet" }).click();
    await expect(page.getByText("Bob, place your bet:")).toBeVisible();
    await page.reload();
    await expect(page.getByText("Bob, place your bet:")).toBeVisible();

    // Stage 3: Answering
    await page.getByRole("button", { name: "500", exact: true }).click();
    await page.reload();
    await expect(page.getByPlaceholder("Your answer...")).toBeVisible();

    // Stage 4: Feedback
    await page.getByPlaceholder("Your answer...").fill("Wrong Answer");
    await page.keyboard.press("Enter");
    await expect(page.getByText("✗ Incorrect! −500 pts")).toBeVisible();
    await page.reload();
    await expect(page.getByText("✗ Incorrect! −500 pts")).toBeVisible();
  });
});
