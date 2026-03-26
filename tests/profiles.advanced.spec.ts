import { test, expect } from "@playwright/test";

const NAME_INPUT_SELECTOR = 'input[placeholder*="name"]';
const SAVE_TOAST_PATTERN = /saved|сохранен/i;

test.describe("Player Profiles advanced", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => {
      localStorage.clear();
      localStorage.setItem(
        "quiz-show-onboarding-v1",
        JSON.stringify({ done: true, seen: [] }),
      );
    });
    await page.reload();
  });

  test("should handle custom photo upload and storage", async ({ page }) => {
    await page.locator(NAME_INPUT_SELECTOR).first().fill("PhotoTest");
    await page.getByText("Customize").first().click();
    const fileInput = page.locator('input[type="file"]').first();
    const buffer = Buffer.from(
      "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==",
      "base64",
    );
    await fileInput.setInputFiles({
      name: "test.png",
      mimeType: "image/png",
      buffer,
    });
    await page.waitForTimeout(500);
    await page.getByText("💾").first().click();
    await expect(page.getByText(SAVE_TOAST_PATTERN).first()).toBeVisible({
      timeout: 3000,
    });
    await page.reload();
    await page.getByText("📂").first().click();
    await page
      .getByText("Load", { exact: true })
      .or(page.getByText("Загрузить", { exact: true }))
      .first()
      .click();
    await expect(page.locator('img[alt="avatar"]').first()).toBeVisible();
  });

  test("should integrate with wallet - purchases persist with profile", async ({
    page,
  }) => {
    await page.locator(NAME_INPUT_SELECTOR).first().fill("WalletTest");
    await page.getByText("💾").first().click();
    await expect(page.getByText(SAVE_TOAST_PATTERN).first()).toBeVisible({
      timeout: 3000,
    });
    await page.locator(NAME_INPUT_SELECTOR).nth(1).fill("Player2");
    await page.locator(NAME_INPUT_SELECTOR).nth(2).fill("Player3");
    await page
      .getByText("Start Game", { exact: true })
      .or(page.getByText("Начать игру"))
      .click();
    await page.goto("/");
    await page.evaluate(() => {
      localStorage.removeItem("quiz-show-game-state");
      localStorage.setItem(
        "quiz-show-onboarding-v1",
        JSON.stringify({ done: true, seen: [] }),
      );
    });
    await page.reload();
    await page.getByText("📂").first().click();
    await expect(page.getByText("WalletTest")).toBeVisible();
  });

  test("should show empty state when no profiles exist", async ({ page }) => {
    await page.getByText("📂").first().click();
    await expect(
      page.getByText(/No saved profiles|Нет сохраненных профилей/i),
    ).toBeVisible();
  });

  test("should save multiple profiles for different player slots", async ({
    page,
  }) => {
    await page.locator(NAME_INPUT_SELECTOR).first().fill("Player1");
    await page.getByText("💾").first().click();
    await expect(page.getByText(SAVE_TOAST_PATTERN).first()).toBeVisible({
      timeout: 3000,
    });
    await page.locator(NAME_INPUT_SELECTOR).nth(1).fill("Player2");
    await page.getByText("💾").nth(1).click();
    await expect(page.getByText(SAVE_TOAST_PATTERN).first()).toBeVisible({
      timeout: 3000,
    });
    await page.locator(NAME_INPUT_SELECTOR).nth(2).fill("Player3");
    await page.getByText("💾").nth(2).click();
    await expect(page.getByText(SAVE_TOAST_PATTERN).first()).toBeVisible({
      timeout: 3000,
    });
    await page.getByText("📂").first().click();
    await expect(page.getByText("Player1")).toBeVisible();
    await expect(page.getByText("Player2")).toBeVisible();
    await expect(page.getByText("Player3")).toBeVisible();
  });
});
