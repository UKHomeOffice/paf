import { basePage } from './base-page';
import type { Locator, Page } from '@playwright/test';



export class pafAreYouOver18Page extends basePage {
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
      ? "Error: Are you over 18? – GOV.UK"
      : "Are you over 18? – GOV.UK";
  }

  async completeAreYouOver18Page(value: string, testTelephone: string, testText: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    if (value.trim().toLowerCase() === 'yes') {
      await this.selectRadioOrCheckOptionWithText('Yes');
      await this.clearAndEnterTextInElement(this.contactNumber, testTelephone);
      await this.clearAndEnterTextInElement(this.whenToContact, testText);
    } else {
      await this.selectRadioOrCheckOptionWithText('No');
    }
    await this.clickContinueButton();
  }
}
