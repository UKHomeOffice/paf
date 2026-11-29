import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

import type { Locator, Page } from '@playwright/test';

export class pafDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage extends basePage {
  readonly crimeAnotherLocationAddressLine1: Locator;
  readonly crimeAnotherLocationAddressLine2: Locator;
  readonly crimeAnotherLocationAddressTown: Locator;
  readonly crimeAnotherLocationAddressCounty: Locator;
  readonly crimeAnotherLocationAddressPostcode: Locator;
  readonly crimeAnotherLocationPhone: Locator;
  readonly crimeAnotherLocationCountry: Locator;

  constructor(page: Page) {
    super(page);
    this.crimeAnotherLocationAddressLine1 = page.locator('#crime-another-location-address-line1');
    this.crimeAnotherLocationAddressLine2 = page.locator('#crime-another-location-address-line2');
    this.crimeAnotherLocationAddressTown = page.locator('#crime-another-location-address-town');
    this.crimeAnotherLocationAddressCounty = page.locator('#crime-another-location-address-county');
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
      await this.clearAndEnterTextInElement(this.crimeAnotherLocationAddressLine1, c.ADDRESS_LINE_1);
      await this.clearAndEnterTextInElement(this.crimeAnotherLocationAddressLine2, c.ADDRESS_LINE_1);
      await this.clearAndEnterTextInElement(this.crimeAnotherLocationAddressTown, c.ADDRESS_LINE_1);
      await this.clearAndEnterTextInElement(this.crimeAnotherLocationAddressCounty, c.ADDRESS_LINE_1);
      await this.clearAndEnterTextInElement(this.crimeAnotherLocationAddressPostcode, c.POSTCODE);
      await this.clearAndEnterTextInElement(this.crimeAnotherLocationPhone, c.TELEPHONE);
      await this.clearAndEnterTextInElement(this.crimeAnotherLocationCountry, c.COUNTRY_UK);
      await this.clickContinueButton();
    } else {
      await this.crimeAnotherLocationNoAnswer();
    }
  }
  async crimeAnotherLocationNoAnswer() {
    await this.selectRadioOrCheckOptionWithText('No');
    await this.clickContinueButton();
  }
}
