import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

import type { Locator, Page } from '@playwright/test';

export class pafPleaseTellUsAnythingElseAboutTheCompanyBusinessOrEducationProviderThatYouThinkWeShouldKnowPage extends basePage {
  readonly companyOtherInfo: Locator;

  constructor(page: Page) {
    super(page);
    this.companyOtherInfo = page.locator('#company-other-info');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Please tell us anything else about the company, business or education provider that you think we should know – GOV.UK"
      : "Please tell us anything else about the company, business or education provider that you think we should know – GOV.UK";
  }

  async answerAdditionalOrganisationInformation() {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.companyOtherInfo, c.TEXT);
    await this.clickContinueButton();
  }
}
