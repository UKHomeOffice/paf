import { pafWhatIsThePersonSApproximateAgePage } from './paf-what-is-the-person-s-approximate-age-page';

export class pafWhatIsThePersonSApproximateAgeAdditionalPage extends pafWhatIsThePersonSApproximateAgePage {
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What is the person's approximate age? – GOV.UK"
      : "What is the person's approximate age? – GOV.UK";
  }
  readonly pageHeading = this.headerText;

  async completeWhatIsThePersonSApproximateAgeAdditionalPage(value: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.selectRadioOrCheckOptionWithText(value);
    await this.clickContinueButton();
  }
}
