import { expect, Locator, Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

export class basePage {
  readonly page: Page;
  readonly headerText: Locator;
  readonly dateDay: Locator;
  readonly dateMonth: Locator;
  readonly dateYear: Locator;
  readonly continueButton: Locator;
  readonly submitButton: Locator;
  readonly thereIsAProblemText: Locator;
  readonly errorSummaryList: Locator;

  constructor(page: Page) {
    this.page = page;
    this.headerText = page.locator('h1');
    this.dateDay = page.locator('input[id*="day"]');
    this.dateMonth = page.locator('input[id*="month"]');
    this.dateYear = page.locator('input[id*="year"]');
    this.continueButton = page.getByRole('button', { name: /^(Continue|Save and continue)$/ });
    this.submitButton = page.getByRole('button', { name: /^(Submit|Confirm submission)$/ });
    this.thereIsAProblemText = page.locator('#error-summary-title');
    this.errorSummaryList = page.locator("[class='govuk-list govuk-error-summary__list']");
  }

  async assertPageTitle(expectedTitle: string) {
    await expect(this.page).toHaveTitle(expectedTitle);
  }

  async assertAccessibility() {
    const results = await this.scanForAccessibilityIssues();
    // Record violations without stopping the test; it still fails in the final report.That what the expect.soft does.
    // Format violation details as JSON with two-space indentation for readability.
    expect.soft(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
  }

  async scanForAccessibilityIssues() {
    await this.page.waitForLoadState('load');
    await expect(this.headerText).toBeVisible();

    return new AxeBuilder({ page: this.page })
      // Runs axe in legacy mode: analyses/scans the current page context, without opening a new page
      .setLegacyMode()
      .withTags([
        'wcag2a',
        'wcag2aa',
      ])
      .analyze();
  }

  async clickContinueButton() {
    await this.continueButton.click();
  }

  async clickSubmitButton() {
    await this.submitButton.click();
  }

  async selectRadioOrCheckOptionWithText(optionText: string) {
    const roleOption = this.page.getByRole('radio', { name: optionText, exact: true })
      .or(this.page.getByRole('checkbox', { name: optionText, exact: true }));

    if (await roleOption.count()) {
      await roleOption.first().click();
      return;
    }

    await this.page.getByLabel(optionText, { exact: true }).click();
  }

  async selectAndContinue(label: string) {
    await this.selectRadioOrCheckOptionWithText(label);
    await this.clickContinueButton();
  }

  async answerYesNoUnknown(value: string) {
    const normalizedValue = value.trim().toLowerCase();
    const label = normalizedValue === 'yes' ? 'Yes' : normalizedValue === 'no' ? 'No' : "I don't know";

    await this.selectAndContinue(label);
  }

  async clearAndEnterTextInElement(locator: Locator, text: string) {
    await locator.fill(text);
    await locator.press('Tab');
  }

  async fillIfPresent(id: string, value: string) {
    const field = this.page.locator(`#${id}`);

    if (await field.count()) {
      await field.fill(value);
    }
  }

  async fillMany(ids: string[], value: string) {
    for (const id of ids) {
      await this.fillIfPresent(id, value);
    }
  }

  async enterDateOrDob(value: string) {
    const [day, month, year] = value.split('/');
    await this.clearAndEnterTextInElement(this.dateDay, day);
    await this.clearAndEnterTextInElement(this.dateMonth, month);
    await this.clearAndEnterTextInElement(this.dateYear, year);
  }

  async completeTextPage(ids: string[], value: string) {
    await this.fillMany(ids, value);
    await this.clickContinueButton();
  }

  async getThereIsAProblemTextErrorText(): Promise<string | null> {
    return await this.thereIsAProblemText.textContent();
  }

  async getErrorSummaryListText(): Promise<string | null> {
    return await this.errorSummaryList.textContent();
  }

  generateRandomAlphabetString(length: number): string {
    if (!Number.isSafeInteger(length) || length < 0) throw new Error(`Invalid random string length: ${length}`);
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
    return Array.from({ length }, () => alphabet[Math.floor(Math.random() * alphabet.length)]).join('');
  }
}
