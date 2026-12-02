import { basePage } from './base-page';


import type { Locator, Page } from '@playwright/test';

export class pafWhatIsTheCompanysContactDetailsIfKnownPage extends basePage {
  readonly reportPersonOccupationCompanyAddressLine1: Locator;
  readonly reportPersonOccupationCompanyAddressLine2: Locator;
  readonly reportPersonOccupationCompanyAddressTown: Locator;
  readonly reportPersonOccupationCompanyAddressCounty: Locator;
  readonly reportPersonOccupationCompanyAddressPostcode: Locator;
  readonly reportPersonOccupationCompanyPhone: Locator;
  readonly reportPersonOccupationCompanyEmail: Locator;

  constructor(page: Page) {
    super(page);
    this.reportPersonOccupationCompanyAddressLine1 = page.locator('#report-person-occupation-company-address-line1');
    this.reportPersonOccupationCompanyAddressLine2 = page.locator('#report-person-occupation-company-address-line2');
    this.reportPersonOccupationCompanyAddressTown = page.locator('#report-person-occupation-company-address-town');
    this.reportPersonOccupationCompanyAddressCounty = page.locator('#report-person-occupation-company-address-county');
    this.reportPersonOccupationCompanyAddressPostcode = page.locator('#report-person-occupation-company-address-postcode');
    this.reportPersonOccupationCompanyPhone = page.locator('#report-person-occupation-company-phone');
    this.reportPersonOccupationCompanyEmail = page.locator('#report-person-occupation-company-email');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What is the company's contact details (if known)? – GOV.UK"
      : "What is the company's contact details (if known)? – GOV.UK";
  }

  async completeWhatIsTheCompanysContactDetailsIfKnownPage(testAddressLine1: string, testAddressLine2: string, testAddressTown: string, testAddressCounty: string, testPostcode: string, testTelephone: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.reportPersonOccupationCompanyAddressLine1, testAddressLine1);
    await this.clearAndEnterTextInElement(this.reportPersonOccupationCompanyAddressLine2, testAddressLine2);
    await this.clearAndEnterTextInElement(this.reportPersonOccupationCompanyAddressTown, testAddressTown);
    await this.clearAndEnterTextInElement(this.reportPersonOccupationCompanyAddressCounty, testAddressCounty);
    await this.clearAndEnterTextInElement(this.reportPersonOccupationCompanyAddressPostcode, testPostcode);
    await this.clearAndEnterTextInElement(this.reportPersonOccupationCompanyPhone, testTelephone);
    await this.clickContinueButton();
  }
}
