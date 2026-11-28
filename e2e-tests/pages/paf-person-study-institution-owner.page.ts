import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

import type { Locator, Page } from '@playwright/test';

export class pafPersonStudyInstitutionOwnerPage extends basePage {
  readonly reportPersonStudyInstitutionOwner: Locator;

  constructor(page: Page) {
    super(page);
    this.reportPersonStudyInstitutionOwner = page.locator('#report-person-study-institution-owner');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Institution Owner – GOV.UK"
      : "Institution Owner – GOV.UK";
  }

  async answerInstitutionOwnerKnowledge(value: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.answerYesNoUnknown(value);
  }
}
