import { basePage } from './base-page';


import type { Locator, Page } from '@playwright/test';

export class pafWhatIsTheTypeOfCompanyBusinessOrEducationProviderPage extends basePage {
  readonly companyTypes: Locator;

  constructor(page: Page) {
    super(page);
    this.companyTypes = page.locator('#company-types');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What is the type of company, business or education provider? – GOV.UK"
      : "What is the type of company, business or education provider? – GOV.UK";
  }
  readonly pageHeading = this.headerText;

  async completeWhatIsTheTypeOfCompanyBusinessOrEducationProviderPage(testOrganisationType: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.companyTypes, testOrganisationType);
    await this.clickContinueButton();
  }
}
