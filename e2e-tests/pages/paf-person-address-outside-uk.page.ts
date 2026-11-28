import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

import type { Locator, Page } from '@playwright/test';

export class pafPersonAddressOutsideUkPage extends basePage {
  readonly reportPersonLocationOutsideUkAddressCountry: Locator;

  constructor(page: Page) {
    super(page);
    this.reportPersonLocationOutsideUkAddressCountry = page.locator('#report-person-location-outside-uk-address-country');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What is the person's address (Outside UK)? – GOV.UK"
      : "What is the person's address (Outside UK)? – GOV.UK";
  }

  async answerPersonAddressOutsideUk() {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.fillMany(
      [
        'report-person-location-outside-uk-address-line1',
        'report-person-location-outside-uk-address-line2',
        'report-person-location-outside-uk-address-town',
        'report-person-location-outside-uk-address-county',
        'report-person-location-outside-uk-address-postcode'
      ],
      c.ADDRESS_LINE_1
    );
    await this.clearAndEnterTextInElement(this.reportPersonLocationOutsideUkAddressCountry, c.COUNTRY);
    await this.clickContinueButton();
  }
}