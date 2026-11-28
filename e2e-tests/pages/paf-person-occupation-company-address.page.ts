import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

import type { Locator, Page } from '@playwright/test';

export class pafPersonOccupationCompanyAddressPage extends basePage {
  readonly reportPersonOccupationCompanyAddressPostcode: Locator;
  readonly reportPersonOccupationCompanyPhone: Locator;
  readonly reportPersonOccupationCompanyEmail: Locator;

  constructor(page: Page) {
    super(page);
    this.reportPersonOccupationCompanyAddressPostcode = page.locator('#report-person-occupation-company-address-postcode');
    this.reportPersonOccupationCompanyPhone = page.locator('#report-person-occupation-company-phone');
    this.reportPersonOccupationCompanyEmail = page.locator('#report-person-occupation-company-email');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What is the company's contact details (if known)? – GOV.UK"
      : "What is the company's contact details (if known)? – GOV.UK";
  }

  async answerEmployerCompanyContactDetails() {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.fillMany(
      [
        'report-person-occupation-company-address-line1',
        'report-person-occupation-company-address-line2',
        'report-person-occupation-company-address-town',
        'report-person-occupation-company-address-county'
      ],
      c.ADDRESS_LINE_1
    );
    await this.clearAndEnterTextInElement(this.reportPersonOccupationCompanyAddressPostcode, c.POSTCODE);
    await this.clearAndEnterTextInElement(this.reportPersonOccupationCompanyPhone, c.TELEPHONE);
    await this.clickContinueButton();
  }
}
