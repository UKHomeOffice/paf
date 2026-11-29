import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

import type { Locator, Page } from '@playwright/test';

export class pafWhatIsThePersonNationalityPage extends basePage {
  readonly reportPersonNationality: Locator;

  constructor(page: Page) {
    super(page);
    this.reportPersonNationality = page.locator('#report-person-nationality');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What is the person's nationality? – GOV.UK"
      : "What is the person's nationality? – GOV.UK";
  }

  async answerPersonNationality() {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.reportPersonNationality, c.NATIONALITY);
    await this.clickContinueButton();
  }
}
