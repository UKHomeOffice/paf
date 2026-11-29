import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';
import type { Locator, Page } from '@playwright/test';

export class pafWhenIsTheCrimeHappeningPage extends basePage {

  readonly happeningNowInfo: Locator;
  readonly ongoingInfo: Locator;
  readonly alreadyHappenedInfo: Locator;


  constructor(page: Page) {
    super(page);
    this.happeningNowInfo = page.locator('#happening-now-info');
    this.ongoingInfo = page.locator('#ongoing-info');
    this.alreadyHappenedInfo = page.locator('#already-happened-info');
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
        await this.clearAndEnterTextInElement(this.happeningNowInfo, c.TEXT);
        return this.clickContinueButton();
      case 'Ongoing':
        await this.selectRadioOrCheckOptionWithText('Ongoing');
        await this.clearAndEnterTextInElement(this.ongoingInfo, c.TEXT);
        return this.clickContinueButton();
      case 'Already happened':
        await this.selectRadioOrCheckOptionWithText('Already happened');
        await this.clearAndEnterTextInElement(this.alreadyHappenedInfo, c.TEXT);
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
