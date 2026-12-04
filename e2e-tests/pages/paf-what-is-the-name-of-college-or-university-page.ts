import { basePage } from './base-page';


import type { Locator, Page } from '@playwright/test';

export class pafWhatIsTheNameOfCollegeOrUniversityPage extends basePage {
  readonly reportPersonStudyName: Locator;

  constructor(page: Page) {
    super(page);
    this.reportPersonStudyName = page.locator('#report-person-study-name');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What is the name of college or university? – GOV.UK"
      : "What is the name of college or university? – GOV.UK";
  }

  async completeWhatIsTheNameOfCollegeOrUniversityPage(testText: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.reportPersonStudyName, testText);
    await this.clickContinueButton();
  }
}
