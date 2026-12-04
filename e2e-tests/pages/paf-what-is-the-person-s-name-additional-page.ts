import { basePage } from './base-page';

import type { Locator, Page } from '@playwright/test';

export class pafWhatIsThePersonSNameAdditionalPage extends basePage {
  readonly personAddFirstName: Locator;
  readonly personAddFamilyName: Locator;
  readonly personAddNickname: Locator;

  constructor(page: Page) {
    super(page);
    this.personAddFirstName = page.locator('#personAddFirstName');
    this.personAddFamilyName = page.locator('#personAddFamilyName');
    this.personAddNickname = page.locator('#personAddNickname');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What is the person's name? – GOV.UK"
      : "What is the person's name? – GOV.UK";
  }
  readonly pageHeading = this.headerText;

  async completeWhatIsThePersonSNameAdditionalPage(testFirstName: string, testLastName: string, testNickname: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.personAddFirstName, testFirstName);
    await this.clearAndEnterTextInElement(this.personAddFamilyName, testLastName);
    await this.clearAndEnterTextInElement(this.personAddNickname, testNickname);
    await this.clickContinueButton();
  }
}
