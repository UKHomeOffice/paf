import { basePage } from './base-page';

export class pafWhatIsTheCrimeYouAreReportingPage extends basePage {
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What is the crime you are reporting? – GOV.UK"
      : "What is the crime you are reporting? – GOV.UK";
  }

  async completeWhatIsTheCrimeYouAreReportingPage(crimeType: string) {
    await this.assertPageTitle(await this.expectedPageTitle());

    switch (crimeType) {
      case 'Immigration all':
        await this.selectRadioOrCheckOptionWithText('Immigration Crime');
        await this.selectRadioOrCheckOptionWithText('No permission to stay in the UK');
        await this.selectRadioOrCheckOptionWithText('Illegal working');
        await this.selectRadioOrCheckOptionWithText('Employer employing illegal workers');
        await this.selectRadioOrCheckOptionWithText('Student working full time');
        await this.selectRadioOrCheckOptionWithText('Fake marriage');
        await this.selectRadioOrCheckOptionWithText('Fake or false documents');
        await this.selectRadioOrCheckOptionWithText('Helping people to enter or stay in the UK illegally');
        await this.selectRadioOrCheckOptionWithText('Lied on application');
        await this.selectRadioOrCheckOptionWithText('Human trafficking / smuggling / slavery');
        await this.selectRadioOrCheckOptionWithText('Other immigration crimes');
        break;
      case 'Smuggling all':
        await this.selectRadioOrCheckOptionWithText('Smuggling');
        await this.selectRadioOrCheckOptionWithText('Drug smuggling');
        await this.selectRadioOrCheckOptionWithText('Cash smuggling');
        await this.selectRadioOrCheckOptionWithText('Cigarette and tobacco smuggling');
        await this.selectRadioOrCheckOptionWithText('Firearms smuggling');
        await this.selectRadioOrCheckOptionWithText('Alcohol smuggling');
        await this.selectRadioOrCheckOptionWithText('Other smuggling');
        break;
      case 'Immigration Crime - Illegal workers, Lied on application, Other immigration crimes':
        await this.selectRadioOrCheckOptionWithText('Immigration Crime');
        await this.selectRadioOrCheckOptionWithText('Employer employing illegal workers');
        await this.selectRadioOrCheckOptionWithText('Lied on application');
        await this.selectRadioOrCheckOptionWithText('Other immigration crimes');
        break;
      default:
        throw new Error(`Crime type not understood: ${crimeType}`);
    }

    await this.clickContinueButton();
  }

}
