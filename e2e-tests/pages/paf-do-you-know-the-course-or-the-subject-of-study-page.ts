import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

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

  async answerStudySubject() {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.reportPersonStudySubject, c.TEXT);
    await this.clickContinueButton();
  }
}
