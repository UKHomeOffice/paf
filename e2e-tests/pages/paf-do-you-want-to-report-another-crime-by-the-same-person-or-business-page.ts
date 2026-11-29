import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

import type { Locator, Page } from '@playwright/test';

export class pafDoYouWantToReportAnotherCrimeByTheSamePersonOrBusinessPage extends basePage {
  readonly otherInfoAnotherCrimeDescription: Locator;

  constructor(page: Page) {
    super(page);
    this.otherInfoAnotherCrimeDescription = page.locator('#other-info-another-crime-description');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Do you want to report another crime by the same person or business? – GOV.UK"
      : "Do you want to report another crime by the same person or business? – GOV.UK";
  }
  readonly pageHeading = this.headerText;

  async answerAnotherCrime(value: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    if (value.trim().toLowerCase() === 'yes') {
      await this.selectRadioOrCheckOptionWithText('Yes');
      await this.clearAndEnterTextInElement(this.otherInfoAnotherCrimeDescription, c.TEXT);
    } else {
      await this.selectRadioOrCheckOptionWithText('No');
    }
    await this.clickContinueButton();
  }

}
