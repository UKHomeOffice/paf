import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

import type { Locator, Page } from '@playwright/test';

export class pafPersonContactDetailsPage extends basePage {
  readonly reportPersonLocationMobile: Locator;
  readonly reportPersonLocationPhone: Locator;
  readonly reportPersonLocationEmail: Locator;

  constructor(page: Page) {
    super(page);
    this.reportPersonLocationMobile = page.locator('#report-person-location-mobile');
    this.reportPersonLocationPhone = page.locator('#report-person-location-phone');
    this.reportPersonLocationEmail = page.locator('#report-person-location-email');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What is the person's contact details (if known) – GOV.UK"
      : "What is the person's contact details (if known) – GOV.UK";
  }

  async answerPersonContactDetails() {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.reportPersonLocationMobile, c.TELEPHONE);
    await this.clearAndEnterTextInElement(this.reportPersonLocationPhone, c.TELEPHONE);
    await this.clearAndEnterTextInElement(this.reportPersonLocationEmail, c.SAS_HOF_EMAIL);
    await this.clickContinueButton();
  }
}
