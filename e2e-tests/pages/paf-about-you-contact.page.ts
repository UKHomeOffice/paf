import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

import type { Locator, Page } from '@playwright/test';

export class pafCanWeContactYouIfRequiredToDiscussTheInformationYouHaveProvidedPage extends basePage {
  readonly contactNumber: Locator;
  readonly whenToContact: Locator;

  constructor(page: Page) {
    super(page);
    this.contactNumber = page.locator('#contact-number');
    this.whenToContact = page.locator('#when-to-contact');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Can we contact you if required, to discuss the information you have provided? – GOV.UK"
      : "Can we contact you if required, to discuss the information you have provided? – GOV.UK";
  }
  readonly pageHeading = this.headerText;

  async answerAboutYouContactDetails() {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.selectRadioOrCheckOptionWithText('Yes');
    await this.clickContinueButton();
  }
}
