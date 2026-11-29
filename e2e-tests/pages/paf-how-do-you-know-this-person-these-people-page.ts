import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

import type { Locator, Page } from '@playwright/test';

export class pafHowDoYouKnowThisPersonThesePeoplePage extends basePage {
  readonly howDoYouKnowThePerson: Locator;

  constructor(page: Page) {
    super(page);
    this.howDoYouKnowThePerson = page.locator('#how-do-you-know-the-person');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: How do you know this person/ these people? – GOV.UK"
      : "How do you know this person/ these people? – GOV.UK";
  }
  readonly pageHeading = this.headerText;

  async answerHowDoYouKnowThePerson() {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.howDoYouKnowThePerson, c.TEXT);
    await this.clickContinueButton();
  }
}
