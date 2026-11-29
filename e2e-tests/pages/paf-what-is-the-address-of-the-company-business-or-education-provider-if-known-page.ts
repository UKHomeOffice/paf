import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

import type { Locator, Page } from '@playwright/test';

export class pafWhatIsTheAddressOfTheCompanyBusinessOrEducationProviderIfKnownPage extends basePage {
  readonly companyAddressLine1: Locator;
  readonly companyAddressLine2: Locator;
  readonly companyTown: Locator;
  readonly companyCounty: Locator;
  readonly companyPostcode: Locator;

  constructor(page: Page) {
    super(page);
    this.companyAddressLine1 = page.locator('#company-address-line1');
    this.companyAddressLine2 = page.locator('#company-address-line2');
    this.companyTown = page.locator('#company-town');
    this.companyCounty = page.locator('#company-county');
    this.companyPostcode = page.locator('#company-postcode');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What is the address of the company, business or education provider (if known)? – GOV.UK"
      : "What is the address of the company, business or education provider (if known)? – GOV.UK";
  }
  readonly pageHeading = this.headerText;

  async answerOrganisationAddress() {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.companyAddressLine1, c.ADDRESS_LINE_1);
    await this.clearAndEnterTextInElement(this.companyAddressLine2, c.ADDRESS_LINE_1);
    await this.clearAndEnterTextInElement(this.companyTown, c.ADDRESS_LINE_1);
    await this.clearAndEnterTextInElement(this.companyCounty, c.ADDRESS_LINE_1);
    await this.clearAndEnterTextInElement(this.companyPostcode, c.POSTCODE);
    await this.clickContinueButton();
  }
}
