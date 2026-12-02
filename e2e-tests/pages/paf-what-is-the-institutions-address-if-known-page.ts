import { basePage } from './base-page';


import type { Locator, Page } from '@playwright/test';

export class pafWhatIsTheInstitutionsAddressIfKnownPage extends basePage {
  readonly addressLineOne: Locator;
  readonly addressLineTwo: Locator;
  readonly townOrCity: Locator;
  readonly county: Locator;
  readonly postcode: Locator;

  constructor(page: Page) {
    super(page);
    this.addressLineOne = page.locator('#report-person-study-address-line1');
    this.addressLineTwo = page.locator('#report-person-study-address-line2');
    this.townOrCity = page.locator('#report-person-study-address-town');
    this.county = page.locator('#report-person-study-address-county');
    this.postcode = page.locator('#report-person-study-address-postcode');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What is the institution's address (if known)? – GOV.UK"
      : "What is the institution's address (if known)? – GOV.UK";
  }

  async completeWhatIsTheInstitutionsAddressIfKnownPage(testAddressLine1: string, testAddressLine2: string, testAddressTown: string, testAddressCounty: string, testPostcode: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.addressLineOne, testAddressLine1);
    await this.clearAndEnterTextInElement(this.addressLineTwo, testAddressLine2);
    await this.clearAndEnterTextInElement(this.townOrCity, testAddressTown);
    await this.clearAndEnterTextInElement(this.county, testAddressCounty);
    await this.clearAndEnterTextInElement(this.postcode, testPostcode);
    await this.clickContinueButton();
  }
}
