import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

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

  async answerInstitutionAddress() {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.addressLineOne, c.ADDRESS_LINE_1);
    await this.clearAndEnterTextInElement(this.addressLineTwo, c.ADDRESS_LINE_1);
    await this.clearAndEnterTextInElement(this.townOrCity, c.ADDRESS_LINE_1);
    await this.clearAndEnterTextInElement(this.county, c.ADDRESS_LINE_1);
    await this.clearAndEnterTextInElement(this.postcode, c.POSTCODE);
    await this.clickContinueButton();
  }
}
