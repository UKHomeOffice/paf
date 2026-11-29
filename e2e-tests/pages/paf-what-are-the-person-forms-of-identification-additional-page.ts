import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

import type { Locator, Page } from '@playwright/test';

export class pafWhatAreThePersonFormsOfIdentificationAdditionalPage extends basePage {
  readonly personAddPassport: Locator;
  readonly personAddId: Locator;
  readonly personAddNi: Locator;

  constructor(page: Page) {
    super(page);
    this.personAddPassport = page.locator('#personAddPassport');
    this.personAddId = page.locator('#personAddId');
    this.personAddNi = page.locator('#personAddNi');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What are the person's forms of identification? – GOV.UK"
      : "What are the person's forms of identification? – GOV.UK";
  }
  readonly pageHeading = this.headerText;

  async answerAdditionalPersonIdentification() {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.personAddPassport, c.TEXT);
    await this.clearAndEnterTextInElement(this.personAddId, c.TEXT);
    await this.clearAndEnterTextInElement(this.personAddNi, c.TEXT);
    await this.clickContinueButton();
    await this.clickContinueButton();
  }
}
