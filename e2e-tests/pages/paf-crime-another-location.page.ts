import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

import type { Locator, Page } from '@playwright/test';

export class pafCrimeAnotherLocationPage extends basePage {
  readonly crimeAnotherLocationAddressPostcode: Locator;
  readonly crimeAnotherLocationPhone: Locator;
  readonly crimeAnotherLocationCountry: Locator;

  constructor(page: Page) {
    super(page);
    this.crimeAnotherLocationAddressPostcode = page.locator('#crime-another-location-address-postcode');
    this.crimeAnotherLocationPhone = page.locator('#crime-another-location-phone');
    this.crimeAnotherLocationCountry = page.locator('#crime-another-location-country');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Do you want to tell us about another location where the crime is taking place? – GOV.UK"
      : "Do you want to tell us about another location where the crime is taking place? – GOV.UK";
  }
  readonly pageHeading = this.headerText;

  async answerAnotherCrimeLocation(value: string) {
    if (value.trim().toLowerCase() === 'n/a') return;

    await this.assertPageTitle(await this.expectedPageTitle());
    if (value.trim().toLowerCase() === 'yes') {
      await this.selectRadioOrCheckOptionWithText('Yes');
      await this.fillMany(
        [
          'crime-another-location-address-line1',
          'crime-another-location-address-line2',
          'crime-another-location-address-town',
          'crime-another-location-address-county'
        ],
        c.ADDRESS_LINE_1
      );
      await this.clearAndEnterTextInElement(this.crimeAnotherLocationAddressPostcode, c.POSTCODE);
      await this.clearAndEnterTextInElement(this.crimeAnotherLocationPhone, c.TELEPHONE);
      await this.clearAndEnterTextInElement(this.crimeAnotherLocationCountry, c.COUNTRY_UK);
      await this.clickContinueButton();
    } else {
      await this.crimeAnotherLocationNoAnswer();
    }
  }
  async crimeAnotherLocationNoAnswer() {
    await this.selectAndContinue('No');
  }
}
