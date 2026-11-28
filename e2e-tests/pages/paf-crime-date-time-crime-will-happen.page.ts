import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

import type { Locator, Page } from '@playwright/test';

export class pafCrimeDateTimeCrimeWillHappenPage extends basePage {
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

  async answerCrimeDateTime() {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.fillDateByPrefix('date-crime-will-happen', c.FUTURE_DATE);
    await this.clearAndEnterTextInElement(this.timeCrimeWillHappenHour, c.TIME_HOUR);
    await this.clearAndEnterTextInElement(this.timeCrimeWillHappenMinute, c.TIME_MINUTE);
    await this.clickContinueButton();
  }
}
