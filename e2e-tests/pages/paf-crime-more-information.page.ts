import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

import type { Locator, Page } from '@playwright/test';

export class pafIfYouHaveAnyMoreInformationAboutWhenItIsHappeningPleaseTellUsHerePage extends basePage {
  readonly whenWillCrimeHappenMoreInfo: Locator;

  constructor(page: Page) {
    super(page);
    this.whenWillCrimeHappenMoreInfo = page.locator('#when-will-crime-happen-more-info');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: If you have any more information about when it is happening please tell us here: – GOV.UK"
      : "If you have any more information about when it is happening please tell us here: – GOV.UK";
  }
  readonly pageHeading = this.headerText;

  async answerAdditionalCrimeTimeInformation() {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.whenWillCrimeHappenMoreInfo, c.TEXT);
    await this.clickContinueButton();
  }
}
