import { basePage } from './base-page';


import type { Locator, Page } from '@playwright/test';

export class pafEnterTheCompanyBusinessOrEducationProvidersContactDetailsIfKnownPage extends basePage {
  readonly companyPhone: Locator;
  readonly companyEmail: Locator;
  readonly companyWebsite: Locator;

  constructor(page: Page) {
    super(page);
    this.companyPhone = page.locator('#company-phone');
    this.companyEmail = page.locator('#company-email');
    this.companyWebsite = page.locator('#company-website');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Enter the company, business or education provider's contact details (if known) – GOV.UK"
      : "Enter the company, business or education provider's contact details (if known) – GOV.UK";
  }
  readonly pageHeading = this.headerText;

  async completeEnterTheCompanyBusinessOrEducationProvidersContactDetailsIfKnownPage(testTelephone: string, testSasHofEmail: string, testWebsite: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.companyPhone, testTelephone);
    await this.clearAndEnterTextInElement(this.companyEmail, testSasHofEmail);
    await this.clearAndEnterTextInElement(this.companyWebsite, testWebsite);
    await this.clickContinueButton();
  }
}
