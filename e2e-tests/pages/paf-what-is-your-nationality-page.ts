import { basePage } from './base-page';

import type { Locator, Page } from '@playwright/test';

export class pafWhatIsYourNationalityPage extends basePage {
  readonly aboutYouNationality: Locator;

  constructor(page: Page) {
    super(page);
    this.aboutYouNationality = page.locator('#about-you-nationality');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What is your nationality? – GOV.UK"
      : "What is your nationality? – GOV.UK";
  }
  readonly pageHeading = this.headerText;

  async completeWhatIsYourNationalityPage(testNationality: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.aboutYouNationality, testNationality);
    await this.clickContinueButton();
  }
}
