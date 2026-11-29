import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';
import type { Locator, Page } from '@playwright/test';

export class pafHaveYouReportedTheCrimeBeforePage extends basePage {
  readonly haveYouReportedBefore: Locator;

  constructor(page: Page) {
    super(page);
    this.haveYouReportedBefore = page.locator('#have-you-reported-before');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Have you reported the crime before? – GOV.UK"
      : "Have you reported the crime before? – GOV.UK";
  }
  readonly pageHeading = this.headerText;

  async answerHaveYouReportedBefore() {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.haveYouReportedBefore, c.TEXT);
    await this.clickContinueButton();
  }
}
