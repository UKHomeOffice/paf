import { basePage } from './base-page';

export class pafDoYouKnowIfThePersonHasAJobPage extends basePage {
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Do you know if the person has a job? – GOV.UK"
      : "Do you know if the person has a job? – GOV.UK";
  }

  async completeDoYouKnowIfThePersonHasAJobPage(value: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.selectRadioOrCheckOptionWithText(value);
    await this.clickContinueButton();
  }
}
