import { test, expect } from "@playwright/test";

test.describe("Settings control", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => {
      localStorage.setItem(
        "quiz-show-onboarding-v1",
        JSON.stringify({ done: true, seen: ["setup", "board", "question"] }),
      );
    });
    await page.reload();
  });

  test("desktop opens dropdown and closes on outside click", async ({
    page,
  }) => {
    await page.getByTestId("settings-toggle").click();
    await expect(page.getByTestId("settings-theme-toggle")).toBeVisible();
    await page.mouse.click(10, 10);
    await expect(page.getByTestId("settings-theme-toggle")).toBeHidden();
  });

  test("settings is visible in setup and board phases", async ({ page }) => {
    await expect(page.getByTestId("settings-toggle")).toBeVisible();

    const inputs = page.getByPlaceholder("Enter name...");
    await inputs.nth(0).fill("Alice");
    await inputs.nth(1).fill("Bob");
    await inputs.nth(2).fill("Charlie");
    await page.getByRole("button", { name: "Start Game" }).click();

    await expect(page.getByTestId("settings-toggle")).toBeVisible();
  });
});

test.describe("Settings control mobile", () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      const original = window.matchMedia.bind(window);
      window.matchMedia = ((query: string) => {
        if (query === "(pointer: coarse)") {
          return {
            matches: true,
            media: query,
            onchange: null,
            addEventListener: () => undefined,
            removeEventListener: () => undefined,
            addListener: () => undefined,
            removeListener: () => undefined,
            dispatchEvent: () => false,
          } as MediaQueryList;
        }
        if (query === "(hover: none)") {
          return {
            matches: true,
            media: query,
            onchange: null,
            addEventListener: () => undefined,
            removeEventListener: () => undefined,
            addListener: () => undefined,
            removeListener: () => undefined,
            dispatchEvent: () => false,
          } as MediaQueryList;
        }
        return original(query);
      }) as typeof window.matchMedia;
    });

    await page.goto("/");
    await page.evaluate(() => {
      localStorage.setItem(
        "quiz-show-onboarding-v1",
        JSON.stringify({ done: true, seen: ["setup", "board", "question"] }),
      );
    });
    await page.reload();
  });

  test("opens right slide-over and can be closed", async ({ page }) => {
    await page.getByTestId("settings-toggle").click();
    await expect(page.getByRole("heading", { name: "Settings" })).toBeVisible();
    await expect(page.getByTestId("settings-language-toggle")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("heading", { name: "Settings" })).toBeHidden();
  });
});
