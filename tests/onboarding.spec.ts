import { test, expect } from "@playwright/test";

test.describe("In-game onboarding", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => {
      localStorage.removeItem("quiz-show-onboarding-v1");
      localStorage.removeItem("quiz-show-game-state");
    });
    await page.reload();
  });

  test("shows onboarding on first launch", async ({ page }) => {
    await expect(page.locator(".driver-popover")).toBeVisible();
    await expect(page.locator(".driver-popover-title")).toContainText(
      "Sidebar options",
    );
  });

  test("supports Russian onboarding text", async ({ page }) => {
    // Click settings toggle via evaluate to bypass any overlay issues
    await page.evaluate(() => {
      (
        document.querySelector('[data-testid="settings-toggle"]') as HTMLElement
      )?.click();
    });

    // Wait for the language toggle to be available
    await page.waitForSelector('[data-testid="settings-language-toggle"]', {
      timeout: 10000,
    });
    const langToggle = page.getByTestId("settings-language-toggle");
    await expect(langToggle).toBeVisible();

    // Toggle language via evaluate for reliability
    await page.waitForTimeout(200);
    await page.evaluate(() => {
      (
        document.querySelector(
          '[data-testid="settings-language-toggle"]',
        ) as HTMLElement
      )?.click();
    });

    // Check if the button changed to RU
    // Language change causes rerender and might close the popover.
    await expect(async () => {
      const currentToggle = page.getByTestId("settings-language-toggle");
      if (!(await currentToggle.isVisible())) {
        await page.evaluate(() => {
          (
            document.querySelector(
              '[data-testid="settings-toggle"]',
            ) as HTMLElement
          )?.click();
        });
        await expect(currentToggle).toBeVisible();
      }

      const text = await currentToggle.textContent();
      if (text?.trim() === "EN") {
        await page.evaluate(() => {
          (
            document.querySelector(
              '[data-testid="settings-language-toggle"]',
            ) as HTMLElement
          )?.click();
        });
      }

      await expect(currentToggle).toHaveText("RU");
    }).toPass({ timeout: 10000 });

    // The popover might restart. Let's wait for the title to change to Russian.
    await expect(page.locator(".driver-popover-title")).toContainText(
      "Боковая панель",
      { timeout: 10000 },
    );
  });

  test("pauses question timer while question onboarding is open", async ({
    page,
  }) => {
    await page.evaluate(() => {
      localStorage.setItem(
        "quiz-show-onboarding-v1",
        JSON.stringify({ done: false, seen: ["setup", "board"] }),
      );
    });
    await page.reload();

    const inputs = page.getByPlaceholder("Enter name...");
    await inputs.nth(0).fill("Alice");
    await inputs.nth(1).fill("Bob");
    await inputs.nth(2).fill("Charlie");
    await page.getByRole("button", { name: "Start Game" }).click();

    await page
      .locator("button")
      .filter({ hasText: /^(100|200|300|400|500)$/ })
      .first()
      .click();
    await expect(page.locator(".driver-popover-title")).toContainText(
      "Question area",
    );

    const timerText = page.locator(
      '[data-tour="question-timer"] >> text=/\\d+s/',
    );
    const startValue = await timerText.textContent();
    await page.waitForTimeout(2200);
    const afterValue = await timerText.textContent();
    expect(afterValue).toBe(startValue);
  });
});
