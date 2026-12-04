import { basePage } from './base-page';


import type { Locator, Page } from '@playwright/test';

export class pafWhatIsThePersonsPlaceOfBirthPage extends basePage {
  readonly reportPersonPlaceOfBirth: Locator;

  constructor(page: Page) {
    super(page);
    this.reportPersonPlaceOfBirth = page.locator('#report-person-place-of-birth');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What is the person's place of birth? – GOV.UK"
      : "What is the person's place of birth? – GOV.UK";
  }

  async completeWhatIsThePersonsPlaceOfBirthPage(testCountry: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.reportPersonPlaceOfBirth, testCountry);
    await this.clickContinueButton();
  }
}
