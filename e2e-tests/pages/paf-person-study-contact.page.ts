import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

import type { Locator, Page } from '@playwright/test';

export class pafPersonStudyContactPage extends basePage {
  readonly reportPersonStudyTelephone: Locator;
  readonly reportPersonStudyEmail: Locator;
  readonly reportPersonStudyUrl: Locator;

  constructor(page: Page) {
    super(page);
    this.reportPersonStudyTelephone = page.locator('#report-person-study-phone');
    this.reportPersonStudyEmail = page.locator('#report-person-study-email');
    this.reportPersonStudyUrl = page.locator('#report-person-study-url');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What is the institution's contact details (if known)? – GOV.UK"
      : "What is the institution's contact details (if known)? – GOV.UK";
  }

  async answerInstitutionContactDetails() {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.reportPersonStudyTelephone, c.TELEPHONE);
    await this.clearAndEnterTextInElement(this.reportPersonStudyEmail, c.SAS_HOF_EMAIL);
    await this.clearAndEnterTextInElement(this.reportPersonStudyUrl, c.URL);
    await this.clickContinueButton();
  }
}
