import { basePage } from './base-page';


import type { Locator, Page } from '@playwright/test';

export class pafTellUsTheTimeAndDateTheCrimeWillHappenIfYouKnowThemPage extends basePage {
  readonly timeCrimeWillHappenHour: Locator;
  readonly timeCrimeWillHappenMinute: Locator;

  constructor(page: Page) {
    super(page);
    this.timeCrimeWillHappenHour = page.locator('#time-crime-will-happen-hour');
    this.timeCrimeWillHappenMinute = page.locator('#time-crime-will-happen-minute');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Tell us the time and date the crime will happen, if you know them – GOV.UK"
      : "Tell us the time and date the crime will happen, if you know them – GOV.UK";
  }
  readonly pageHeading = this.headerText;

  async completeTellUsTheTimeAndDateTheCrimeWillHappenIfYouKnowThemPage(testFutureDate: string, testTimeHour: string, testTimeMinute: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.enterDateOrDob(testFutureDate);
    await this.clearAndEnterTextInElement(this.timeCrimeWillHappenHour, testTimeHour);
    await this.clearAndEnterTextInElement(this.timeCrimeWillHappenMinute, testTimeMinute);
    await this.clickContinueButton();
  }
}
