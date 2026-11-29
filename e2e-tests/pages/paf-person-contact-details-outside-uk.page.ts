import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

import type { Locator, Page } from '@playwright/test';

export class pafWhatIsThePersonContactDetailsIfKnownUkPage extends basePage {
  readonly reportPersonLocationOutsideUkMobile: Locator;
  readonly reportPersonLocationOutsideUkPhone: Locator;
  readonly reportPersonLocationOutsideUkEmail: Locator;

  constructor(page: Page) {
    super(page);
    this.reportPersonLocationOutsideUkMobile = page.locator('#report-person-location-outside-uk-mobile');
    this.reportPersonLocationOutsideUkPhone = page.locator('#report-person-location-outside-uk-phone');
    this.reportPersonLocationOutsideUkEmail = page.locator('#report-person-location-outside-uk-email');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What is the person's contact details (if known) – GOV.UK"
      : "What is the person's contact details (if known) – GOV.UK";
  }

  async answerPersonContactDetailsOutsideUk() {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.reportPersonLocationOutsideUkMobile, c.TELEPHONE);
    await this.clearAndEnterTextInElement(this.reportPersonLocationOutsideUkPhone, c.TELEPHONE);
    await this.clearAndEnterTextInElement(this.reportPersonLocationOutsideUkEmail, c.SAS_HOF_EMAIL);
    await this.clickContinueButton();
  }
}
