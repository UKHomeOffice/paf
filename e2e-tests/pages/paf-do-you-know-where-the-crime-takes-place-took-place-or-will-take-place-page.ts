import { basePage } from './base-page';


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

  async completeDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage(value: string, testCountryUk: string, testAddressLine1: string, testAddressLine2: string, testAddressTown: string, testAddressCounty: string, testPostcode: string, testTelephone: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    if (value.trim().toLowerCase() === 'yes') {
      await this.selectRadioOrCheckOptionWithText('Yes');
      await this.clearAndEnterTextInElement(this.crimeLocationCountry, testCountryUk);
      await this.clearAndEnterTextInElement(this.crimeLocationAddressLine1, testAddressLine1);
      await this.clearAndEnterTextInElement(this.crimeLocationAddressLine2, testAddressLine2);
      await this.clearAndEnterTextInElement(this.crimeLocationAddressTown, testAddressTown);
      await this.clearAndEnterTextInElement(this.crimeLocationAddressCounty, testAddressCounty);
      await this.clearAndEnterTextInElement(this.crimeLocationAddressPostcode, testPostcode);
      await this.clearAndEnterTextInElement(this.crimeLocationPhone, testTelephone);
    } else {
      await this.selectRadioOrCheckOptionWithText('No');
    }
    await this.clickContinueButton();
  }
}
