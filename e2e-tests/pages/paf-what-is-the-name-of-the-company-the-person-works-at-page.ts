import { basePage } from './base-page';


import type { Locator, Page } from '@playwright/test';

export class pafWhatIsTheNameOfTheCompanyThePersonWorksAtPage extends basePage {
  readonly reportPersonOccupationCompanyName: Locator;

  constructor(page: Page) {
    super(page);
    this.reportPersonOccupationCompanyName = page.locator('#report-person-occupation-company-name');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What is the name of the company the person works at? – GOV.UK"
      : "What is the name of the company the person works at? – GOV.UK";
  }

  async completeWhatIsTheNameOfTheCompanyThePersonWorksAtPage(testText: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.reportPersonOccupationCompanyName, testText);
    await this.clickContinueButton();
  }
}
