import { basePage } from './base-page';


import type { Locator, Page } from '@playwright/test';

export class pafWhatDaysDoesThePersonWorkPage extends basePage {
  readonly reportPersonOccupationDays: Locator;

  constructor(page: Page) {
    super(page);
    this.reportPersonOccupationDays = page.locator('#report-person-occupation-days');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What days does the person work? – GOV.UK"
      : "What days does the person work? – GOV.UK";
  }

  async completeWhatDaysDoesThePersonWorkPage(testText: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.reportPersonOccupationDays, testText);
    await this.clickContinueButton();
  }
}
