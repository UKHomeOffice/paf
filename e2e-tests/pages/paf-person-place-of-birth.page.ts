import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

import type { Locator, Page } from '@playwright/test';

export class pafWhatIsThePersonsPlaceOfBirthPage extends basePage {
  readonly reportPersonPlaceOfBirth: Locator;

  constructor(page: Page) {
    super(page);
    this.reportPersonPlaceOfBirth = page.locator('#report-person-place-of-birth');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What is the person's place of birth? – GOV.UK"
      : "What is the person's place of birth? – GOV.UK";
  }

  async answerPersonPlaceOfBirth() {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.reportPersonPlaceOfBirth, c.COUNTRY);
    await this.clickContinueButton();
  }
}
