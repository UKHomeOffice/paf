import { basePage } from './base-page';

export class pafWhatIsThePersonSApproximateAgePage extends basePage {
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What is the person's approximate age? – GOV.UK"
      : "What is the person's approximate age? – GOV.UK";
  }
  readonly pageHeading = this.headerText;

  async completeWhatIsThePersonSApproximateAgePage(value: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.selectRadioOrCheckOptionWithText(value);
    await this.clickContinueButton();
  }
}
