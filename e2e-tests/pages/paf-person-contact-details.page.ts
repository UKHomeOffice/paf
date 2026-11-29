import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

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

  async answerPersonContactDetails() {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.mobileNumber, c.TELEPHONE);
    await this.clearAndEnterTextInElement(this.telephoneNumber, c.TELEPHONE);
    await this.clearAndEnterTextInElement(this.email, c.SAS_HOF_EMAIL);
    await this.clickContinueButton();
  }
}
