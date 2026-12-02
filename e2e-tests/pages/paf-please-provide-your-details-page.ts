import { basePage } from './base-page';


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

  async completePleaseProvideYourDetailsPage(testFirstName: string, testLastName: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.firstName, testFirstName);
    await this.clearAndEnterTextInElement(this.familyName, testLastName);
    await this.clickContinueButton();
  }
}
