import { test, expect } from "@playwright/test";

const NAME_INPUT_SELECTOR = 'input[placeholder*="name"]';
const SAVE_TOAST_PATTERN = /saved|сохранен/i;

test.describe("Player Profiles basic", () => {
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

  test("should save a profile with name and customization", async ({
    page,
  }) => {
    const nameInput = page.locator(NAME_INPUT_SELECTOR).first();
    await nameInput.fill("TestPlayer");
    await page.getByText("Customize").first().click();
    await page
      .locator('button[type="button"]')
      .filter({ hasText: "🦊" })
      .first()
      .click();
    await page.getByText("💾").first().click();
    await expect(page.getByText(SAVE_TOAST_PATTERN).first()).toBeVisible({
      timeout: 3000,
    });
    await page.reload();
    await page.getByText("📂").first().click();
    await expect(page.getByText("TestPlayer")).toBeVisible();
  });

  test("should load a profile and populate player setup", async ({ page }) => {
    await page.locator(NAME_INPUT_SELECTOR).first().fill("LoadTest");
    await page.getByText("💾").first().click();
    await expect(page.getByText(SAVE_TOAST_PATTERN).first()).toBeVisible({
      timeout: 3000,
    });
    await page.locator(NAME_INPUT_SELECTOR).first().fill("");
    await page.getByText("📂").first().click();
    await page
      .getByText("Load", { exact: true })
      .or(page.getByText("Загрузить", { exact: true }))
      .first()
      .click();
    await expect(page.locator(NAME_INPUT_SELECTOR).first()).toHaveValue(
      "LoadTest",
    );
  });

  test("should delete a profile", async ({ page }) => {
    await page.locator(NAME_INPUT_SELECTOR).first().fill("DeleteMe");
    await page.getByText("💾").first().click();
    await expect(page.getByText(SAVE_TOAST_PATTERN).first()).toBeVisible({
      timeout: 3000,
    });
    await page.getByText("📂").first().click();
    await page
      .getByText("Delete", { exact: true })
      .or(page.getByText("Удалить", { exact: true }))
      .first()
      .click();
    await page
      .getByText("Confirm?", { exact: true })
      .or(page.getByText("Подтвердить?", { exact: true }))
      .first()
      .click();
    await expect(page.getByText("DeleteMe")).not.toBeVisible();
  });

  test("should prevent duplicate profile names", async ({ page }) => {
    const uniqueName = "Dup" + Math.random().toString(36).substring(7);
    await page.locator(NAME_INPUT_SELECTOR).first().fill(uniqueName);
    await page.getByText("💾").first().click();
    const successToast = page.getByText(SAVE_TOAST_PATTERN).first();
    await expect(successToast).toBeVisible({ timeout: 3000 });
    await successToast.waitFor({ state: "hidden", timeout: 10000 });
    await page.locator(NAME_INPUT_SELECTOR).first().fill(uniqueName);
    await page.getByText("💾").first().click();
    await expect(
      page.getByText(/already exists|уже существует/i).first(),
    ).toBeVisible({ timeout: 5000 });
  });
});
