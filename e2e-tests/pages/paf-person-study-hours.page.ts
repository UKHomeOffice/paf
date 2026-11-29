import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

import type { Locator, Page } from '@playwright/test';

export class pafWhatHoursOfTheDayDoesThePersonStudyPage extends basePage {
  readonly reportPersonStudyHours: Locator;

  constructor(page: Page) {
    super(page);
    this.reportPersonStudyHours = page.locator('#report-person-study-hours');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What hours of the day does the person study? – GOV.UK"
      : "What hours of the day does the person study? – GOV.UK";
  }

  async answerStudyHours() {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.reportPersonStudyHours, c.TEXT);
    await this.clickContinueButton();
  }
}
