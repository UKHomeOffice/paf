import { basePage } from './base-page';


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

  async completeDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage(value: string, testAddressLine1: string, testAddressLine2: string, testAddressTown: string, testAddressCounty: string, testPostcode: string, testTelephone: string, testCountryUk: string) {
    if (value.trim().toLowerCase() === 'n/a') return;

    await this.assertPageTitle(await this.expectedPageTitle());
    if (value.trim().toLowerCase() === 'yes') {
      await this.selectRadioOrCheckOptionWithText('Yes');
      await this.clearAndEnterTextInElement(this.crimeAnotherLocationAddressLine1, testAddressLine1);
      await this.clearAndEnterTextInElement(this.crimeAnotherLocationAddressLine2, testAddressLine2);
      await this.clearAndEnterTextInElement(this.crimeAnotherLocationAddressTown, testAddressTown);
      await this.clearAndEnterTextInElement(this.crimeAnotherLocationAddressCounty, testAddressCounty);
      await this.clearAndEnterTextInElement(this.crimeAnotherLocationAddressPostcode, testPostcode);
      await this.clearAndEnterTextInElement(this.crimeAnotherLocationPhone, testTelephone);
      await this.clearAndEnterTextInElement(this.crimeAnotherLocationCountry, testCountryUk);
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
