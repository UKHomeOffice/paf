import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

import type { Locator, Page } from '@playwright/test';

export class pafWhatIsTheCompanyBusinessOrEducationProviderIfKnownPage extends basePage {
  readonly organisationCompanyName: Locator;

  constructor(page: Page) {
    super(page);
    this.organisationCompanyName = page.locator('#organisation-company-name');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What is the company, business or education provider (if known)? – GOV.UK"
      : "What is the company, business or education provider (if known)? – GOV.UK";
  }

  async answerOrganisationName() {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.organisationCompanyName, c.COMPANY_NAME);
    await this.clickContinueButton();
  }
}
