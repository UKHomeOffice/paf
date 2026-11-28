import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

import type { Locator, Page } from '@playwright/test';

export class pafCrimeLocationPage extends basePage {
  readonly crimeLocationAddressPostcode: Locator;
  readonly crimeLocationPhone: Locator;
  readonly crimeLocationCountry: Locator;

  constructor(page: Page) {
    super(page);
    this.crimeLocationAddressPostcode = page.locator('#crime-location-address-postcode');
    this.crimeLocationPhone = page.locator('#crime-location-phone');
    this.crimeLocationCountry = page.locator('#crime-location-country');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Do you know where the crime takes place, took place or will take place? – GOV.UK"
      : "Do you know where the crime takes place, took place or will take place? – GOV.UK";
  }
  readonly pageHeading = this.headerText;

  async answerCrimeLocation(value: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    if (value.trim().toLowerCase() === 'yes') {
      await this.selectRadioOrCheckOptionWithText('Yes');
      await this.fillMany(
        [
          'crime-location-address-line1',
          'crime-location-address-line2',
          'crime-location-address-town',
          'crime-location-address-county'
        ],
        c.ADDRESS_LINE_1
      );
      await this.clearAndEnterTextInElement(this.crimeLocationAddressPostcode, c.POSTCODE);
      await this.clearAndEnterTextInElement(this.crimeLocationPhone, c.TELEPHONE);
      await this.clearAndEnterTextInElement(this.crimeLocationCountry, c.COUNTRY_UK);
      await this.clickContinueButton();
    } else {
          await this.selectAndContinue('No');

    }
  }

}
