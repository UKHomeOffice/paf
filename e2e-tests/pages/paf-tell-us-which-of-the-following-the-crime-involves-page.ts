import { basePage } from './base-page';
import type { Locator, Page } from '@playwright/test';
export class pafTellUsWhichOfTheFollowingTheCrimeInvolvesPage extends basePage {

   readonly freightTextArea: Locator;
   readonly expressMailCourierTextArea: Locator;
   readonly postTextArea: Locator;

   constructor(page: Page) {
    super(page);
    this.freightTextArea = page.locator('#freight-more-info');
    this.expressMailCourierTextArea = page.locator('#express-more-info');
    this.postTextArea = page.locator('#post-more-info');
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Tell us which of the following the crime involves: – GOV.UK"
      : "Tell us which of the following the crime involves: – GOV.UK";
  }
  readonly pageHeading = this.headerText;

  async answerDeliveryInvolvement(value: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.selectRadioOrCheckOptionWithText(value);
    await this.clickContinueButton();
  }
}
