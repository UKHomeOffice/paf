import { basePage } from './base-page';


import type { Locator, Page } from '@playwright/test';

export class pafWhatIsThePersonsAddressOutsideUKPage extends basePage {
  readonly reportPersonLocationOutsideUkAddressLine1: Locator;
  readonly reportPersonLocationOutsideUkAddressLine2: Locator;
  readonly reportPersonLocationOutsideUkAddressTown: Locator;
  readonly reportPersonLocationOutsideUkAddressCounty: Locator;
  readonly reportPersonLocationOutsideUkAddressPostcode: Locator;
  readonly reportPersonLocationOutsideUkAddressCountry: Locator;

  constructor(page: Page) {
    super(page);
    this.reportPersonLocationOutsideUkAddressLine1 = page.locator('#report-person-location-outside-uk-address-line1');
    this.reportPersonLocationOutsideUkAddressLine2 = page.locator('#report-person-location-outside-uk-address-line2');
    this.reportPersonLocationOutsideUkAddressTown = page.locator('#report-person-location-outside-uk-address-town');
    this.reportPersonLocationOutsideUkAddressCounty = page.locator('#report-person-location-outside-uk-address-county');
    this.reportPersonLocationOutsideUkAddressPostcode = page.locator('#report-person-location-outside-uk-address-postcode');
    this.reportPersonLocationOutsideUkAddressCountry = page.locator('#report-person-location-outside-uk-address-country');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What is the person's address (Outside UK)? – GOV.UK"
      : "What is the person's address (Outside UK)? – GOV.UK";
  }

  async completeWhatIsThePersonsAddressOutsideUKPage(testAddressLine1: string, testAddressLine2: string, testAddressTown: string, testAddressCounty: string, testPostcode: string, testCountry: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.reportPersonLocationOutsideUkAddressLine1, testAddressLine1);
    await this.clearAndEnterTextInElement(this.reportPersonLocationOutsideUkAddressLine2, testAddressLine2);
    await this.clearAndEnterTextInElement(this.reportPersonLocationOutsideUkAddressTown, testAddressTown);
    await this.clearAndEnterTextInElement(this.reportPersonLocationOutsideUkAddressCounty, testAddressCounty);
    await this.clearAndEnterTextInElement(this.reportPersonLocationOutsideUkAddressPostcode, testPostcode);
    await this.clearAndEnterTextInElement(this.reportPersonLocationOutsideUkAddressCountry, testCountry);
    await this.clickContinueButton();
  }
}