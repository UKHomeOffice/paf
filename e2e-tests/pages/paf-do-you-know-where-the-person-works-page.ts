import { basePage } from './base-page';

export class pafDoYouKnowWhereThePersonWorksPage extends basePage {
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Do you know where the person works? – GOV.UK"
      : "Do you know where the person works? – GOV.UK";
  }

  async completeDoYouKnowWhereThePersonWorksPage(value: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.selectRadioOrCheckOptionWithText(value);
    await this.clickContinueButton();
  }
}
