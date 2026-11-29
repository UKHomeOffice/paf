import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

import type { Locator, Page } from '@playwright/test';

export class pafWhatTypeOfJobOrOccupationDoesThePersonHavePage extends basePage {
  readonly reportPersonOccupationType: Locator;

  constructor(page: Page) {
    super(page);
    this.reportPersonOccupationType = page.locator('#report-person-occupation-type');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What type of job or occupation does the person have? – GOV.UK"
      : "What type of job or occupation does the person have? – GOV.UK";
  }

  async answerOccupationType() {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.reportPersonOccupationType, c.OCCUPATION);
    await this.clickContinueButton();
  }
}
