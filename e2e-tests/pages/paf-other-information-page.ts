import { basePage } from './base-page';

import { Locator, Page } from 'playwright-core';

export class pafOtherInformationPage extends basePage {

  readonly otherInformationTextArea: Locator;

  constructor(page: Page) {
    super(page);
    this.otherInformationTextArea = page.locator('#other-info-description');
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Other information – GOV.UK"
      : "Other information – GOV.UK";
  }

  async completeOtherInformationPage(testText: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.otherInformationTextArea, testText);
    await this.clickContinueButton();
  }
}
