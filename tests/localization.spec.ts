import { test, expect } from "@playwright/test";

test.describe("Interface Localization Support", () => {
  const openSettings = async (page: import("@playwright/test").Page) => {
    await page.getByTestId("settings-toggle").click();
  };

  const toggleLanguage = async (page: import("@playwright/test").Page) => {
    await openSettings(page);
    await page.getByTestId("settings-language-toggle").click();
    await page.keyboard.press("Escape");
  };

  test.beforeEach(async ({ page }) => {
    page.on("console", (msg) => console.log("BROWSER CONSOLE:", msg.text()));
    page.on("pageerror", (err) => console.log("BROWSER ERROR:", err.message));
    await page.goto("/");
    await page.evaluate(() => {
      localStorage.setItem(
        "quiz-show-onboarding-v1",
        JSON.stringify({ done: true, seen: ["setup", "board", "question"] }),
      );
    });
    await page.reload();
    await page.waitForLoadState("networkidle");
  });

  test("switch between English and Russian in Setup", async ({ page }) => {
    // Default is English
    await page.waitForSelector("h1", { timeout: 15000 });

    await expect(
      page.getByRole("heading", { name: /YOUR GAME/i }),
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: /Start Game/i }),
    ).toBeVisible();

    // Switch to Russian
    await toggleLanguage(page);
    await expect(
      page.getByRole("heading", { name: /СВОЯ ИГРА/i }),
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: /Начать игру/i }),
    ).toBeVisible();

    // Switch back to English
    await toggleLanguage(page);
    await expect(
      page.getByRole("heading", { name: "YOUR GAME", exact: false }),
    ).toBeVisible();
  });

  test("topics are localized on the board", async ({ page }) => {
    const inputs = page.getByPlaceholder("Enter name...");
    await inputs.nth(0).fill("Alice");
    await inputs.nth(1).fill("Bob");
    await inputs.nth(2).fill("Charlie");
    await page.getByRole("button", { name: "Start Game" }).click();

    // On board, switch to RU
    await toggleLanguage(page);

    // Topics should be in Russian (e.g. "Космос")
    await expect(page.getByText("Космос")).toBeVisible();
    await expect(page.getByText(/Столицы мира/i)).toBeVisible();

    // Switch to EN
    await toggleLanguage(page);
    await expect(page.getByRole("gridcell", { name: "Space" })).toBeVisible();
    await expect(page.getByText(/World Capitals/i)).toBeVisible();
  });

  test("questions and feedback are localized", async ({ page }) => {
    const inputs = page.getByPlaceholder("Enter name...");
    await inputs.nth(0).fill("Alice");
    await inputs.nth(1).fill("Bob");
    await inputs.nth(2).fill("Charlie");
    await page.getByRole("button", { name: "Start Game" }).click();

    // Switch to RU
    await toggleLanguage(page);

    // Click a question in "Космос" (Space)
    const cell = page.locator("button", { hasText: "100" }).first();
    await cell.click();

    // Question should be in Russian
    await expect(
      page.getByText("Какую планету называют красной планетой?"),
    ).toBeVisible();

    // Buzz in (Alice is A)
    await page.keyboard.press("KeyA");
    await expect(page.getByText("Alice отвечает!")).toBeVisible();

    // Answer "Марс"
    await page.getByPlaceholder(/ваш ответ/i).fill("Марс");
    await page.keyboard.press("Enter");

    await expect(page.getByText("✓ Верно!")).toBeVisible();
  });
});
