import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

import type { Locator, Page } from '@playwright/test';

export class pafWhatIsTheNameOfTheCompanyThePersonWorksAtPage extends basePage {
  readonly reportPersonOccupationCompanyName: Locator;

  constructor(page: Page) {
    super(page);
    this.reportPersonOccupationCompanyName = page.locator('#report-person-occupation-company-name');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What is the name of the company the person works at? – GOV.UK"
      : "What is the name of the company the person works at? – GOV.UK";
  }

  async answerEmployerCompanyName() {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.reportPersonOccupationCompanyName, c.TEXT);
    await this.clickContinueButton();
  }
}
