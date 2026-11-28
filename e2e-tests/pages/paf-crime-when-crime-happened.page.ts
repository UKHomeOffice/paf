import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';
import { Page } from '@playwright/test';

export class pafCrimeWhenCrimeHappenedPage extends basePage {

  readonly happeningNowInfo: string;
  readonly ongoingInfo: string;
  readonly alreadyHappenedInfo: string;


  constructor(page: Page) {
    super(page);
    this.happeningNowInfo = "happening-now-info";
    this.ongoingInfo = "ongoing-info";
    this.alreadyHappenedInfo = "already-happened-info";
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: When is the crime happening? – GOV.UK"
      : "When is the crime happening? – GOV.UK";
  }

  async answerWhenCrimeHappens(value: string) {
    await this.assertPageTitle(await this.expectedPageTitle());

    switch (value) {
      case 'Happening now':
        await this.selectRadioOrCheckOptionWithText('Happening now');
        await this.fillIfPresent(this.happeningNowInfo, c.TEXT);
        return this.clickContinueButton();
      case 'Ongoing':
        await this.selectRadioOrCheckOptionWithText('Ongoing');
        await this.fillIfPresent(this.ongoingInfo, c.TEXT);
        return this.clickContinueButton();
      case 'Already happened':
        await this.selectRadioOrCheckOptionWithText('Already happened');
        await this.fillIfPresent(this.alreadyHappenedInfo, c.TEXT);
        return this.clickContinueButton();
      case 'Not yet happened':
        return await this.selectAndContinue('Not yet happened');
      case "I don't know":
        return await this.selectAndContinue("I don't know");
      default:
        throw new Error(`Invalid when crime happened: ${value}`);
    }
  }
}
