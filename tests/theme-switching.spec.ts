import { test, expect } from "@playwright/test";

const SETTINGS_THEME_TOGGLE_TEST_ID = "settings-theme-toggle";

test.describe("Theme switching", () => {
  const openSettings = async (page: import("@playwright/test").Page) => {
    await page.getByTestId("settings-toggle").click();
  };

  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => {
      localStorage.setItem(
        "quiz-show-onboarding-v1",
        JSON.stringify({ done: true, seen: ["setup", "board", "question"] }),
      );
      localStorage.removeItem("theme");
    });
    await page.reload();
  });

  test("uses dark by default, switches to light, and persists after reload", async ({
    page,
  }) => {
    const html = page.locator("html");
    await openSettings(page);
    const toggle = page.getByTestId(SETTINGS_THEME_TOGGLE_TEST_ID);

    await expect(toggle).toContainText("Theme: dark");
    await expect(html).toHaveClass(/dark/);

    await toggle.click();
    await expect(toggle).toContainText("Theme: light");
    await expect(html).toHaveClass(/light/);

    await page.reload();
    await openSettings(page);
    await expect(page.getByTestId(SETTINGS_THEME_TOGGLE_TEST_ID)).toContainText(
      "Theme: light",
    );
    await expect(page.locator("html")).toHaveClass(/light/);

    await page.getByTestId(SETTINGS_THEME_TOGGLE_TEST_ID).click();
    await expect(page.getByTestId(SETTINGS_THEME_TOGGLE_TEST_ID)).toContainText(
      "Theme: dark",
    );
    await expect(page.locator("html")).toHaveClass(/dark/);
  });

  test("shows localized theme toggle label in Russian", async ({ page }) => {
    await openSettings(page);
    await page.getByTestId("settings-language-toggle").click();
    await expect(page.getByTestId(SETTINGS_THEME_TOGGLE_TEST_ID)).toContainText(
      "Тема:",
    );
  });
});
