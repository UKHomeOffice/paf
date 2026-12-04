import { basePage } from './base-page';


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

  async completePleaseTellUsAnythingElseAboutTheCompanyBusinessOrEducationProviderThatYouThinkWeShouldKnowPage(testText: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.companyOtherInfo, testText);
    await this.clickContinueButton();
  }
}
