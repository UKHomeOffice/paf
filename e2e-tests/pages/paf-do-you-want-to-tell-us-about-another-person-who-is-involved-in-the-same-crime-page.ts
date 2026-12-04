import { basePage } from './base-page';

export class pafDoYouWantToTellUsAboutAnotherPersonWhoIsInvolvedInTheSameCrimePage extends basePage {
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Do you want to tell us about another person who is involved in the same crime? – GOV.UK"
      : "Do you want to tell us about another person who is involved in the same crime? – GOV.UK";
  }

  async completeDoYouWantToTellUsAboutAnotherPersonWhoIsInvolvedInTheSameCrimePage(value: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.selectRadioOrCheckOptionWithText(value);
    await this.clickContinueButton();
  }
}
