import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

const HOST_REACTION_TEST_ID = "host-reaction-text";
const GAME_STATE_KEY = "quiz-show-game-state";
async function closeSettingsIfOpen(page: Page) {
  if (await page.getByTestId("settings-language-toggle").isVisible())
    await page.keyboard.press("Escape");
}

async function startGame(page: Page) {
  await page.addInitScript(() => {
    localStorage.setItem(
      "quiz-show-onboarding-v1",
      JSON.stringify({ done: true, seen: ["setup", "board", "question"] }),
    );
  });
  await page.goto("/", { timeout: 60000, waitUntil: "domcontentloaded" });
  await page.waitForURL(/\/setup$/, { timeout: 60000 });
  const inputs = page.getByPlaceholder("Enter name...");
  await expect(inputs.first()).toBeVisible({ timeout: 60000 });
  await inputs.nth(0).fill("Alice");
  await inputs.nth(1).fill("Bob");
  await inputs.nth(2).fill("Charlie");
  await page.getByRole("button", { name: "Start Game" }).click();
}

async function reactionText(page: Page) {
  return (await page.getByTestId(HOST_REACTION_TEST_ID).textContent())?.trim();
}

async function clickFirstCell(page: Page) {
  await page.locator("button").filter({ hasText: /^100$/ }).first().click();
}

async function setFirstCellSpecialType(
  page: Page,
  type: "auction" | "catInBag",
) {
  await page.evaluate(
    ({ gameStateKey, nextType }) => {
      const state = JSON.parse(localStorage.getItem(gameStateKey) || "{}");
      state.phase = "board";
      state.currentRound = 1;
      state.boards[0][0][0].played = false;
      state.boards[0][0][0].type = nextType;
      localStorage.setItem(gameStateKey, JSON.stringify(state));
    },
    { gameStateKey: GAME_STATE_KEY, nextType: type },
  );
}

test.describe("Host Reactions", () => {
  test("shows persistent host overlay after game start", async ({ page }) => {
    await startGame(page);
    await expect(page.getByTestId("host-overlay")).toBeVisible();
    await expect(page.getByTestId(HOST_REACTION_TEST_ID)).not.toHaveText("...");
  });

  test("updates reaction on correct and incorrect answer events", async ({
    page,
  }) => {
    await startGame(page);
    await page.getByTestId("settings-toggle").click();
    await page.getByTestId("settings-devmode-toggle").click();
    await closeSettingsIfOpen(page);

    await clickFirstCell(page);
    const answerText = await page.locator("text=/Answer: .*/").textContent();
    const correctAnswer = answerText?.replace("Answer: ", "").trim() || "";
    await page.keyboard.press("a");
    await page.getByPlaceholder("Type your answer...").fill(correctAnswer);
    await page.keyboard.press("Enter");
    await expect(page.getByRole("button", { name: "Continue" })).toBeVisible();
    const afterCorrect = await reactionText(page);
    expect(afterCorrect).toBeTruthy();

    await page.getByRole("button", { name: "Continue" }).click();
    await page.locator("button").filter({ hasText: /^200$/ }).first().click();
    await page.keyboard.press("a");
    await page.getByPlaceholder("Type your answer...").fill("wrong 1");
    await page.keyboard.press("Enter");
    await page.keyboard.press("l");
    await page.getByPlaceholder("Type your answer...").fill("wrong 2");
    await page.keyboard.press("Enter");
    await page.keyboard.press(" ");
    await page.getByPlaceholder("Type your answer...").fill("wrong 3");
    await page.keyboard.press("Enter");
    await expect(page.getByText("No correct answer")).toBeVisible();
    const afterIncorrect = await reactionText(page);
    expect(afterIncorrect).toBeTruthy();
    expect(afterIncorrect).not.toBe(afterCorrect);
  });

  test("updates reaction on auction, cat in bag, and final round entry", async ({
    page,
  }) => {
    await startGame(page);
    const beforeSpecial = await reactionText(page);

    await setFirstCellSpecialType(page, "auction");
    await page.reload();
    await clickFirstCell(page);
    await expect(page.getByText("Auction!", { exact: true })).toBeVisible();
    const afterAuction = await reactionText(page);
    expect(afterAuction).toBeTruthy();
    expect(afterAuction).not.toBe(beforeSpecial);

    await setFirstCellSpecialType(page, "catInBag");
    await page.reload();
    await clickFirstCell(page);
    await expect(
      page.getByText("Cat in the Bag!", { exact: true }),
    ).toBeVisible();
    const afterCat = await reactionText(page);
    expect(afterCat).toBeTruthy();
    expect(afterCat).not.toBe(afterAuction);

    await page.evaluate((gameStateKey) => {
      const state = JSON.parse(localStorage.getItem(gameStateKey) || "{}");
      state.phase = "roundSummary";
      state.currentRound = 2;
      state.players[0].score = 1000;
      state.players[1].score = 800;
      state.players[2].score = -100;
      for (let r = 0; r < 6; r++) {
        for (let c = 0; c < 5; c++) state.boards[1][r][c].played = true;
      }
      localStorage.setItem(gameStateKey, JSON.stringify(state));
    }, GAME_STATE_KEY);
    await page.reload();
    await page.getByRole("button", { name: "Final Round" }).click();
    await expect(
      page.getByRole("heading", { name: "Final Round" }),
    ).toBeVisible();
    const afterFinal = await reactionText(page);
    expect(afterFinal).toBeTruthy();
    expect(afterFinal).not.toBe(afterCat);
  });

  test("shows long-pause reaction around mid-timer in question phase", async ({
    page,
  }) => {
    await startGame(page);
    const beforeQuestion = await reactionText(page);
    await clickFirstCell(page);
    await expect(page.getByText("Press your key to answer!")).toBeVisible();
    await page.waitForTimeout(16500);
    const afterPause = await reactionText(page);
    expect(afterPause).toBeTruthy();
    expect(afterPause).not.toBe(beforeQuestion);
  });
});
