import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

import type { Locator, Page } from '@playwright/test';

export class pafPersonNamePage extends basePage {
  readonly reportPersonFirstName: Locator;
  readonly reportPersonFamilyName: Locator;
  readonly reportPersonNickname: Locator;

  constructor(page: Page) {
    super(page);
    this.reportPersonFirstName = page.locator('#report-person-first-name');
    this.reportPersonFamilyName = page.locator('#report-person-family-name');
    this.reportPersonNickname = page.locator('#report-person-nickname');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What is the person's name? – GOV.UK"
      : "What is the person's name? – GOV.UK";
  }

  async answerPersonName() {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.reportPersonFirstName, c.FIRST_NAME);
    await this.clearAndEnterTextInElement(this.reportPersonFamilyName, c.LAST_NAME);
    await this.clearAndEnterTextInElement(this.reportPersonNickname, c.NICKNAME);
    await this.clickContinueButton();
  }
}
