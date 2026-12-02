import { basePage } from './base-page';

export class pafWhatIsYourGenderPage extends basePage {
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What is your gender? – GOV.UK"
      : "What is your gender? – GOV.UK";
  }

  async completeWhatIsYourGenderPage(value: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.selectRadioOrCheckOptionWithText(value);
    await this.clickContinueButton();
  }
}
