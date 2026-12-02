import { basePage } from './base-page';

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

  async completeWhenIsTheCrimeHappeningPage(value: string, testText: string) {
    await this.assertPageTitle(await this.expectedPageTitle());

    switch (value) {
      case 'Happening now':
        await this.selectRadioOrCheckOptionWithText('Happening now');
        await this.clearAndEnterTextInElement(this.happeningNowInfo, testText);
        break;
      case 'Ongoing':
        await this.selectRadioOrCheckOptionWithText('Ongoing');
        await this.clearAndEnterTextInElement(this.ongoingInfo, testText);
        break;
      case 'Already happened':
        await this.selectRadioOrCheckOptionWithText('Already happened');
        await this.clearAndEnterTextInElement(this.alreadyHappenedInfo, testText);
        break;
      case 'Not yet happened':
        await this.selectRadioOrCheckOptionWithText('Not yet happened');
        break;
      case "I don't know":
        await this.selectRadioOrCheckOptionWithText("I don't know");
        break;
      default:
        throw new Error(`Invalid when crime happened: ${value}`);
    }
    await this.clickContinueButton();
  }
}
