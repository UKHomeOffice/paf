import { basePage } from './base-page';

import type { Locator, Page } from '@playwright/test';

export class pafWhatIsThePersonNationalityAdditionalPage extends basePage {
  readonly personAddNationality: Locator;

  constructor(page: Page) {
    super(page);
    this.personAddNationality = page.locator('#personAddNationality');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What is the person's nationality? – GOV.UK"
      : "What is the person's nationality? – GOV.UK";
  }
  readonly pageHeading = this.headerText;

  async completeWhatIsThePersonNationalityAdditionalPage(testNationality: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.personAddNationality, testNationality);
    await this.clickContinueButton();
  }
}
