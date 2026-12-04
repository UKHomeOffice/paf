import { basePage } from './base-page';


import type { Locator, Page } from '@playwright/test';

export class pafPleaseTellUsAnythingElseAboutThePersonYouAreReportingThatYouThinkWeShouldKnowPage extends basePage {
  readonly reportPersonAnythingElse: Locator;

  constructor(page: Page) {
    super(page);
    this.reportPersonAnythingElse = page.locator('#report-person-description');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Please tell us anything else about the person you are reporting that you think we should know – GOV.UK"
      : "Please tell us anything else about the person you are reporting that you think we should know – GOV.UK";
  }

  async completePleaseTellUsAnythingElseAboutThePersonYouAreReportingThatYouThinkWeShouldKnowPage(testText: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.reportPersonAnythingElse, testText);
    await this.clickContinueButton();
  }
}
