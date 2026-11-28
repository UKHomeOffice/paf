import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

import type { Locator, Page } from '@playwright/test';

export class pafPersonStudyAddressPage extends basePage {
  readonly reportPersonStudyAddressPostcode: Locator;

  constructor(page: Page) {
    super(page);
    this.reportPersonStudyAddressPostcode = page.locator('#report-person-study-address-postcode');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What is the institution's address (if known)? – GOV.UK"
      : "What is the institution's address (if known)? – GOV.UK";
  }

  async answerInstitutionAddress() {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.fillMany(
      [
        'report-person-study-address-line1',
        'report-person-study-address-line2',
        'report-person-study-address-town',
        'report-person-study-address-county'
      ],
      c.ADDRESS_LINE_1
    );
    await this.clearAndEnterTextInElement(this.reportPersonStudyAddressPostcode, c.POSTCODE);
    await this.clickContinueButton();
  }
}
