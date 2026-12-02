import { basePage } from './base-page';


export class pafWhatIsThePersonSDateOfBirthAdditionalPage extends basePage {
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What is the person's date of birth? – GOV.UK"
      : "What is the person's date of birth? – GOV.UK";
  }
  readonly pageHeading = this.headerText;

  async completeWhatIsThePersonSDateOfBirthAdditionalPage(testDob: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.enterDateOrDob(testDob);
    await this.clickContinueButton();
  }
}
