import { basePage } from './base-page';


import type { Locator, Page } from '@playwright/test';

export class pafDoYouKnowTheCourseOrTheSubjectOfStudyPage extends basePage {
  readonly reportPersonStudySubject: Locator;

  constructor(page: Page) {
    super(page);
    this.reportPersonStudySubject = page.locator('#report-person-study-subject');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Do you know the course or the subject of study? – GOV.UK"
      : "Do you know the course or the subject of study? – GOV.UK";
  }

  async completeDoYouKnowTheCourseOrTheSubjectOfStudyPage(testText: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.reportPersonStudySubject, testText);
    await this.clickContinueButton();
  }
}
