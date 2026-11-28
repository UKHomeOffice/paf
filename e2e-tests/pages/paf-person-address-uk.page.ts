import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

import type { Locator, Page } from '@playwright/test';

export class pafPersonAddressUkPage extends basePage {
  readonly reportPersonLocationUkAddressPostcode: Locator;

  constructor(page: Page) {
    super(page);
    this.reportPersonLocationUkAddressPostcode = page.locator('#report-person-location-uk-address-postcode');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What is the person's address (UK)? – GOV.UK"
      : "What is the person's address (UK)? – GOV.UK";
  }

  async answerPersonAddressUk() {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.fillMany(
      [
        'report-person-location-uk-address-line1',
        'report-person-location-uk-address-line2',
        'report-person-location-uk-address-town',
        'report-person-location-uk-address-county'
      ],
      c.ADDRESS_LINE_1
    );
    await this.clearAndEnterTextInElement(this.reportPersonLocationUkAddressPostcode, c.POSTCODE);
    await this.clickContinueButton();
  }
}
