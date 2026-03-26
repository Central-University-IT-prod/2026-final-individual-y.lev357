import { expect, test, type Page } from "@playwright/test";

async function ensureSettingsOpen(page: Page) {
  const languageToggle = page.getByTestId("settings-language-toggle");
  if (!(await languageToggle.isVisible())) {
    await page.getByTestId("settings-toggle").click();
  }
  await expect(languageToggle).toBeVisible();
}

async function ensureSettingsClosed(page: Page) {
  const languageToggle = page.getByTestId("settings-language-toggle");
  if (await languageToggle.isVisible()) {
    await page.keyboard.press("Escape");
    await expect(languageToggle).toBeHidden();
  }
}

test.describe("Dev Tools round skip", () => {
  test.beforeEach(async ({ page }) => {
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
    await expect(page.locator("h2")).toHaveText("Round 1");
  });

  test("supports forward and backward round jumps", async ({ page }) => {
    await ensureSettingsOpen(page);
    await page.getByTestId("settings-devmode-toggle").click();
    await expect(page.getByTestId("settings-jump-round-1")).toBeVisible();

    await page.getByTestId("settings-jump-round-2").click();
    await ensureSettingsClosed(page);
    await expect(
      page.getByRole("heading", { name: "Round 1 Complete" }),
    ).toBeVisible();

    await page.getByRole("button", { name: "Start Round 2" }).click();
    await expect(page.getByRole("heading", { name: "Round 2" })).toBeVisible();

    await page.evaluate(() => {
      const storageKey = "quiz-show-game-state";
      const stateText = localStorage.getItem(storageKey);
      if (!stateText) return;
      const state = JSON.parse(stateText);
      state.players[0].score = 100;
      localStorage.setItem(storageKey, JSON.stringify(state));
    });
    await page.reload();
    await expect(page.getByRole("heading", { name: "Round 2" })).toBeVisible();

    await ensureSettingsOpen(page);
    if (!(await page.getByTestId("settings-jump-round-1").isVisible())) {
      await page.getByTestId("settings-devmode-toggle").click();
    }
    await page.getByTestId("settings-jump-final").click();
    await ensureSettingsClosed(page);
    await expect(
      page.getByRole("heading", { name: "Round 2 Complete" }),
    ).toBeVisible();

    await page.getByRole("button", { name: "Final Round" }).click();
    await expect(
      page.getByRole("heading", { name: "Final Round" }),
    ).toBeVisible();

    await ensureSettingsOpen(page);
    await page.getByTestId("settings-jump-round-2").click();
    await ensureSettingsClosed(page);
    await expect(page.getByRole("heading", { name: "Round 2" })).toBeVisible();

    await ensureSettingsOpen(page);
    await page.getByTestId("settings-jump-round-1").click();
    await ensureSettingsClosed(page);
    await expect(page.getByRole("heading", { name: "Round 1" })).toBeVisible();
  });

  test("disables final jump when no player has a positive score", async ({
    page,
  }) => {
    await page.evaluate(() => {
      const storageKey = "quiz-show-game-state";
      const stateText = localStorage.getItem(storageKey);
      if (!stateText) return;
      const state = JSON.parse(stateText);
      state.currentRound = 2;
      state.phase = "board";
      state.players = state.players.map((player: { score: number }) => ({
        ...player,
        score: 0,
      }));
      localStorage.setItem(storageKey, JSON.stringify(state));
    });
    await page.reload();
    await expect(page.getByRole("heading", { name: "Round 2" })).toBeVisible();

    await ensureSettingsOpen(page);
    await page.getByTestId("settings-devmode-toggle").click();

    await expect(page.getByTestId("settings-jump-final")).toBeDisabled();
    await expect(page.getByTestId("settings-jump-final-hint")).toBeVisible();
  });
});
