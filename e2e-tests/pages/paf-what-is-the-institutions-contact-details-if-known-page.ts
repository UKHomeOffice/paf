import { basePage } from './base-page';


import type { Locator, Page } from '@playwright/test';

export class pafWhatIsTheInstitutionsContactDetailsIfKnownPage extends basePage {
  readonly telephone: Locator;
  readonly email: Locator;
  readonly website: Locator;

  constructor(page: Page) {
    super(page);
    this.telephone = page.locator('#report-person-study-phone');
    this.email = page.locator('#report-person-study-email');
    this.website = page.locator('#report-person-study-url');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What is the institution's contact details (if known)? – GOV.UK"
      : "What is the institution's contact details (if known)? – GOV.UK";
  }

  async completeWhatIsTheInstitutionsContactDetailsIfKnownPage(testTelephone: string, testSasHofEmail: string, testUrl: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.telephone, testTelephone);
    await this.clearAndEnterTextInElement(this.email, testSasHofEmail);
    await this.clearAndEnterTextInElement(this.website, testUrl);
    await this.clickContinueButton();
  }
}
