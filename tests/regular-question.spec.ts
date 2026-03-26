import { test, expect } from "@playwright/test";

const ANSWER_INPUT_PLACEHOLDER = "Type your answer...";

async function closeSettingsIfOpen(page: import("@playwright/test").Page) {
  const languageToggle = page.getByTestId("settings-language-toggle");
  if (await languageToggle.isVisible()) {
    await page.keyboard.press("Escape");
  }
}

test.describe("Regular Question Core Feature", () => {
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
    await inputs.nth(0).fill("Alice"); // Key: A
    await inputs.nth(1).fill("Bob"); // Key: L
    await inputs.nth(2).fill("Charlie"); // Key: Space
    await page.getByRole("button", { name: "Start Game" }).click();

    // Enable dev mode before selecting question so it stays on
    await page.getByTestId("settings-toggle").click();
    await page.getByTestId("settings-devmode-toggle").click();
    await closeSettingsIfOpen(page);

    // Select a question to enter RegularQuestion mode
    // We use a broader selector to find any question value button
    await page
      .locator("button")
      .filter({ hasText: /^(100|200|300|400|500)$/ })
      .first()
      .click();
  });

  test("should display question text and content", async ({ page }) => {
    // The question text should be in the main card
    const questionText = page.locator(".bg-card p").first();
    await expect(questionText).toBeVisible();
    const text = await questionText.textContent();
    expect(text?.length).toBeGreaterThan(0);

    // Value should be displayed
    const valueText = page.locator("text=/\\d+ pts/");
    await expect(valueText).toBeVisible();
  });

  test("30-second timer starts on open", async ({ page }) => {
    const timerText = page.locator("text=/\\d+s/");
    await expect(timerText).toBeVisible();
    const initialTimeContent = (await timerText.textContent()) || "";
    const match = initialTimeContent.match(/(\d+)s/);
    const seconds = match ? parseInt(match[1]) : NaN;
    // It should be around 30s or 29s
    expect(seconds).toBeLessThanOrEqual(30);
    expect(seconds).toBeGreaterThan(25);
  });

  test("should display topic and player keys hints", async ({ page }) => {
    // Topic hint is typically the first muted-foreground span near the top
    const topicHint = page.locator("span.text-muted-foreground").first();
    await expect(topicHint).toBeVisible();
    const topicText = await topicHint.textContent();
    expect(topicText?.length).toBeGreaterThan(0);

    // Player keys hints should be visible
    await expect(page.getByText("A - Alice")).toBeVisible();
    await expect(page.getByText("L - Bob")).toBeVisible();
    await expect(page.getByText("Space - Charlie")).toBeVisible();
  });

  test("claim answer right by pressing assigned key and highlight answering player", async ({
    page,
  }) => {
    await page.keyboard.press("a");
    await expect(page.getByText("Alice is answering!")).toBeVisible();
    await expect(page.locator('[data-tour="question-timer"]')).toHaveCount(0);

    // Highlight check: player-1-border and glow-gold-strong are applied to the panel
    // We look for the panel containing Alice
    // Let's use the specific class from PlayerPanel.tsx
    const highlightedPanel = page.locator(".player-1-border.glow-gold-strong");
    await expect(highlightedPanel).toBeVisible();
  });

  test("input field for answer entry", async ({ page }) => {
    await page.keyboard.press("l");
    const input = page.getByPlaceholder(ANSWER_INPUT_PLACEHOLDER);
    await expect(input).toBeVisible();
    await expect(input).toBeFocused();
  });

  test("should allow tapping player profile card to buzz in (mobile-friendly)", async ({
    page,
  }) => {
    await page.getByRole("button", { name: /Bob/ }).first().click();
    await expect(page.getByText("Bob is answering!")).toBeVisible();
  });

  test("award points for correct answer and return to board", async ({
    page,
  }) => {
    const answerText = await page.locator("text=/Answer: .*/").textContent();
    const correctAnswer = answerText?.replace("Answer: ", "").trim() || "";

    await page.keyboard.press(" "); // Charlie
    await page.getByPlaceholder(ANSWER_INPUT_PLACEHOLDER).fill(correctAnswer);
    await page.keyboard.press("Enter");

    await expect(page.getByText("Correct!")).toBeVisible();
    await page.getByRole("button", { name: "Continue" }).click();

    // Should return to board
    await expect(page.locator("h2")).toContainText("Round 1");

    // Charlie should have the points (assumed 100 since we picked first 100)
    // Since Dev Mode is on, score is in an input
    const charlieScoreInput = page.locator('input[type="number"]').nth(2);
    await expect(charlieScoreInput).toHaveValue("100");
  });

  test("deduct points for incorrect answer and resume timer", async ({
    page,
  }) => {
    await page.keyboard.press("a");
    await expect(page.locator('[data-tour="question-timer"]')).toHaveCount(0);
    await page.getByPlaceholder(ANSWER_INPUT_PLACEHOLDER).fill("Wrong Answer");
    await page.keyboard.press("Enter");

    await expect(
      page.getByText("Incorrect! Others can still answer."),
    ).toBeVisible();

    // Alice should have negative points
    const aliceScoreInput = page.locator('input[type="number"]').first();
    await expect(aliceScoreInput).toHaveValue("-100");

    // Timer should still be visible and running
    const timer = page.locator('[data-tour="question-timer"]');
    await expect(timer).toBeVisible();
    await expect(timer).toContainText(/\d+s/);
  });

  test("single attempt per player per question", async ({ page }) => {
    await page.keyboard.press("a");
    await page.getByPlaceholder(ANSWER_INPUT_PLACEHOLDER).fill("Wrong 1");
    await page.keyboard.press("Enter");

    // Alice's hint should be struck through (opacity-30 line-through)
    const aliceHint = page.locator("span").filter({ hasText: "A - Alice" });
    await expect(aliceHint).toHaveClass(/line-through/);

    // Pressing 'a' again should NOT trigger answering mode
    await page.keyboard.press("a");
    await expect(page.getByText("Alice is answering!")).not.toBeVisible();
    await expect(page.getByText("Press your key to answer!")).toBeVisible();
  });

  test("game state saved and restored after refresh at any stage", async ({
    page,
  }) => {
    // Stage 1: Question open, Alice buzzed in
    await page.keyboard.press("a");
    await page.reload();

    await expect(page.getByText("Alice is answering!")).toBeVisible();

    // Stage 2: Alice answered incorrectly
    await page.getByPlaceholder(ANSWER_INPUT_PLACEHOLDER).fill("Wrong");
    await page.keyboard.press("Enter");
    await expect(
      page.getByText("Incorrect! Others can still answer."),
    ).toBeVisible();

    await page.reload();
    await expect(
      page.getByText("Incorrect! Others can still answer."),
    ).toBeVisible();
    await expect(
      page.locator("span").filter({ hasText: "A - Alice" }),
    ).toHaveClass(/line-through/);

    // Stage 3: Everyone answered incorrectly (Feedback phase)
    await page.keyboard.press("l");
    await page.getByPlaceholder(ANSWER_INPUT_PLACEHOLDER).fill("Wrong 2");
    await page.keyboard.press("Enter");

    await page.keyboard.press(" ");
    await page.getByPlaceholder(ANSWER_INPUT_PLACEHOLDER).fill("Wrong 3");
    await page.keyboard.press("Enter");

    await expect(page.getByText("No correct answer")).toBeVisible();
    await page.reload();
    await expect(page.getByText("No correct answer")).toBeVisible();
  });
});
