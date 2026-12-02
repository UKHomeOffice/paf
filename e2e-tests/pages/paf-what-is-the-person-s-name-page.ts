import { basePage } from './base-page';


import type { Locator, Page } from '@playwright/test';

export class pafWhatIsThePersonSNamePage extends basePage {
  readonly firstName: Locator;
  readonly familyName: Locator;
  readonly otherName: Locator;

  constructor(page: Page) {
    super(page);
    this.firstName = page.locator('#report-person-first-name');
    this.familyName = page.locator('#report-person-family-name');
    this.otherName = page.locator('#report-person-nickname');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What is the person's name? – GOV.UK"
      : "What is the person's name? – GOV.UK";
  }

  async completeWhatIsThePersonSNamePage(testFirstName: string, testLastName: string, testNickname: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.firstName, testFirstName);
    await this.clearAndEnterTextInElement(this.familyName, testLastName);
    await this.clearAndEnterTextInElement(this.otherName, testNickname);
    await this.clickContinueButton();
  }
}
