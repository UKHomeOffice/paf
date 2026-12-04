import { basePage } from './base-page';


import type { Locator, Page } from '@playwright/test';

export class pafWhatIsThePersonContactDetailsIfKnownPage extends basePage {
  readonly mobileNumber: Locator;
  readonly telephoneNumber: Locator;
  readonly email: Locator;

  constructor(page: Page) {
    super(page);
    this.mobileNumber = page.locator('#report-person-location-mobile');
    this.telephoneNumber = page.locator('#report-person-location-phone');
    this.email = page.locator('#report-person-location-email');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What is the person's contact details (if known) – GOV.UK"
      : "What is the person's contact details (if known) – GOV.UK";
  }

  async completeWhatIsThePersonContactDetailsIfKnownPage(testTelephone: string, testSasHofEmail: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.mobileNumber, testTelephone);
    await this.clearAndEnterTextInElement(this.telephoneNumber, testTelephone);
    await this.clearAndEnterTextInElement(this.email, testSasHofEmail);
    await this.clickContinueButton();
  }
}
