import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

import type { Locator, Page } from '@playwright/test';

export class pafDoesAnyoneElseKnowAboutTheCrimePage extends basePage {
  readonly doesAnyoneElseKnow: Locator;

  constructor(page: Page) {
    super(page);
    this.doesAnyoneElseKnow = page.locator('#does-anyone-else-know');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Does anyone else know about the crime? – GOV.UK"
      : "Does anyone else know about the crime? – GOV.UK";
  }
  readonly pageHeading = this.headerText;

  async answerDoesAnyoneElseKnow() {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.doesAnyoneElseKnow, c.TEXT);
    await this.clickContinueButton();
  }
}
