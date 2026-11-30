import { basePage } from './base-page';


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

  async answerAdditionalPersonIdentification(testText: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.personAddPassport, testText);
    await this.clearAndEnterTextInElement(this.personAddId, testText);
    await this.clearAndEnterTextInElement(this.personAddNi, testText);
    await this.clickContinueButton();
    await this.clickContinueButton();
  }
}
