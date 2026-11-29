import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

import type { Locator, Page } from '@playwright/test';

export class pafDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage extends basePage {
  readonly crimeLocationAddressLine1: Locator;
  readonly crimeLocationAddressLine2: Locator;
  readonly crimeLocationAddressTown: Locator;
  readonly crimeLocationAddressCounty: Locator;
  readonly crimeLocationAddressPostcode: Locator;
  readonly crimeLocationPhone: Locator;
  readonly crimeLocationCountry: Locator;


  constructor(page: Page) {
    super(page);
    this.crimeLocationAddressLine1 = page.locator('#crime-location-address-line1');
    this.crimeLocationAddressLine2 = page.locator('#crime-location-address-line2');
    this.crimeLocationAddressTown = page.locator('#crime-location-address-town');
    this.crimeLocationAddressCounty = page.locator('#crime-location-address-county');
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
      await this.clearAndEnterTextInElement(this.crimeLocationCountry, c.COUNTRY_UK);
      await this.clearAndEnterTextInElement(this.crimeLocationAddressLine1, c.ADDRESS_LINE_1);
      await this.clearAndEnterTextInElement(this.crimeLocationAddressLine2, c.ADDRESS_LINE_1);
      await this.clearAndEnterTextInElement(this.crimeLocationAddressTown, c.ADDRESS_LINE_1);
      await this.clearAndEnterTextInElement(this.crimeLocationAddressCounty, c.ADDRESS_LINE_1);
      await this.clearAndEnterTextInElement(this.crimeLocationAddressPostcode, c.POSTCODE);
      await this.clearAndEnterTextInElement(this.crimeLocationPhone, c.TELEPHONE);
    } else {
      await this.selectRadioOrCheckOptionWithText('No');
    }
    await this.clickContinueButton();
  }
}
