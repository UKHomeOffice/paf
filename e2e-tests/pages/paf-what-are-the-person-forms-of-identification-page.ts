import { basePage } from './base-page';


import type { Locator, Page } from '@playwright/test';

export class pafWhatAreThePersonFormsOfIdentificationPage extends basePage {
  readonly reportPersonPassport: Locator;
  readonly reportPersonId: Locator;
  readonly reportPersonNi: Locator;

  constructor(page: Page) {
    super(page);
    this.reportPersonPassport = page.locator('#report-person-passport');
    this.reportPersonId = page.locator('#report-person-id');
    this.reportPersonNi = page.locator('#report-person-ni');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What are the person's forms of identification? – GOV.UK"
      : "What are the person's forms of identification? – GOV.UK";
  }

  async completeWhatAreThePersonFormsOfIdentificationPage(testText: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.reportPersonPassport, testText);
    await this.clearAndEnterTextInElement(this.reportPersonId, testText);
    await this.clearAndEnterTextInElement(this.reportPersonNi, testText);
    await this.clickContinueButton();
  }
}
