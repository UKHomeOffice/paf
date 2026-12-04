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

  async completeTellUsWhichOfTheFollowingTheCrimeInvolvesPage(value: string, details: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.selectRadioOrCheckOptionWithText(value);
    if (value === 'Freight or cargo') {
      await this.clearAndEnterTextInElement(this.freightTextArea, details);
    } else if (value === 'Express mail/courier') {
      await this.clearAndEnterTextInElement(this.expressMailCourierTextArea, details);
    } else if (value === 'Post') {
      await this.clearAndEnterTextInElement(this.postTextArea, details);
    } 
    await this.clickContinueButton();
  }
}
