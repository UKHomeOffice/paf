import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

import type { Locator, Page } from '@playwright/test';

export class pafWhatDaysDoesThePersonStudyPage extends basePage {
  readonly reportPersonStudyDays: Locator;

  constructor(page: Page) {
    super(page);
    this.reportPersonStudyDays = page.locator('#report-person-study-days');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What days does the person study? – GOV.UK"
      : "What days does the person study? – GOV.UK";
  }

  async answerStudyDays() {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.reportPersonStudyDays, c.TEXT);
    await this.clickContinueButton();
  }
}
