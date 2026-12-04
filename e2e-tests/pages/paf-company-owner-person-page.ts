import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

import type { Locator, Page } from '@playwright/test';

export class pafCompanyOwnerPersonPage extends basePage {
  readonly reportPersonOccupationCompanyOwner: Locator;

  constructor(page: Page) {
    super(page);
    this.reportPersonOccupationCompanyOwner = page.locator('#report-person-occupation-company-owner');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Company Owner – GOV.UK"
      : "Company Owner – GOV.UK";
  }

  async completeCompanyOwnerPersonPage(value: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.selectRadioOrCheckOptionWithText(value);
    await this.clickContinueButton();
  }
}
