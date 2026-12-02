import { basePage } from './base-page';


import type { Locator, Page } from '@playwright/test';

export class pafWhatIsTheCompanyBusinessOrEducationProviderIfKnownPage extends basePage {
  readonly organisationCompanyName: Locator;

  constructor(page: Page) {
    super(page);
    this.organisationCompanyName = page.locator('#organisation-company-name');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What is the company, business or education provider (if known)? – GOV.UK"
      : "What is the company, business or education provider (if known)? – GOV.UK";
  }

  async completeWhatIsTheCompanyBusinessOrEducationProviderIfKnownPage(testCompanyName: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.organisationCompanyName, testCompanyName);
    await this.clickContinueButton();
  }
}
