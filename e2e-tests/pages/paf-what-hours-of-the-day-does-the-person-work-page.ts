import { basePage } from './base-page';


import type { Locator, Page } from '@playwright/test';

export class pafWhatHoursOfTheDayDoesThePersonWorkPage extends basePage {
  readonly reportPersonOccupationHours: Locator;

  constructor(page: Page) {
    super(page);
    this.reportPersonOccupationHours = page.locator('#report-person-occupation-hours');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What hours of the day does the person work? – GOV.UK"
      : "What hours of the day does the person work? – GOV.UK";
  }

  async completeWhatHoursOfTheDayDoesThePersonWorkPage(testText: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.reportPersonOccupationHours, testText);
    await this.clickContinueButton();
  }
}
