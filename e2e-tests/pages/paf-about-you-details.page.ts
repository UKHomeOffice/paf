import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

import type { Locator, Page } from '@playwright/test';

export class pafPleaseProvideYourDetailsPage extends basePage {
  readonly firstName: Locator;
  readonly familyName: Locator;

  constructor(page: Page) {
    super(page);
    this.firstName = page.locator('#about-you-first-name');
    this.familyName = page.locator('#about-you-family-name');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Please provide your details. – GOV.UK"
      : "Please provide your details. – GOV.UK";
  }
  readonly pageHeading = this.headerText;

  async answerAboutYouDetails() {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.firstName, c.FIRST_NAME);
    await this.clearAndEnterTextInElement(this.familyName, c.LAST_NAME);
    await this.clickContinueButton();
  }
}
