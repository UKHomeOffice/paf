import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

import type { Locator, Page } from '@playwright/test';

export class pafInstitutionOwnerPage extends basePage {
  readonly reportPersonStudyInstitutionOwner: Locator;
  readonly whoOwnsOrManages: Locator;

  constructor(page: Page) {
    super(page);
    this.reportPersonStudyInstitutionOwner = page.locator('#report-person-study-institution-owner');
    this.whoOwnsOrManages = page.locator('#report-person-study-manager');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Institution Owner – GOV.UK"
      : "Institution Owner – GOV.UK";
  }

  async answerInstitutionOwnerKnowledge(value: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.whoOwnsOrManages, c.TEXT);
    await this.selectRadioOrCheckOptionWithText(value);
    await this.clickContinueButton();
  }
}
