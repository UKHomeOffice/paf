import { basePage } from './base-page';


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

  async completeWhatIsTheAddressOfTheCompanyBusinessOrEducationProviderIfKnownPage(testAddressLine1: string, testAddressLine2: string, testAddressTown: string, testAddressCounty: string, testPostcode: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.companyAddressLine1, testAddressLine1);
    await this.clearAndEnterTextInElement(this.companyAddressLine2, testAddressLine2);
    await this.clearAndEnterTextInElement(this.companyTown, testAddressTown);
    await this.clearAndEnterTextInElement(this.companyCounty, testAddressCounty);
    await this.clearAndEnterTextInElement(this.companyPostcode, testPostcode);
    await this.clickContinueButton();
  }
}
