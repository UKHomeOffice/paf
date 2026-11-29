import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';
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

  async answerOtherInformation() {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.otherInformationTextArea, c.TEXT);
    await this.clickContinueButton();
  }
}
