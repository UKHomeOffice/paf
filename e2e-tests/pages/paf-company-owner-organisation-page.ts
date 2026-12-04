import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

import type { Locator, Page } from '@playwright/test';

export class pafCompanyOwnerOrganisationPage extends basePage {
  readonly companyOwner: Locator;

  constructor(page: Page) {
    super(page);
    this.companyOwner = page.locator('#company-owner');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Company owner – GOV.UK"
      : "Company owner – GOV.UK";
  }
  readonly pageHeading = this.headerText;

  async completeCompanyOwnerOrganisationPage(value: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.selectRadioOrCheckOptionWithText(value);
    await this.clickContinueButton();
  }
}
