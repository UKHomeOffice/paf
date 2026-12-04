import { basePage } from './base-page';

export class pafWhenWillTheCrimeHappenPage extends basePage {
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: When will the crime happen? – GOV.UK"
      : "When will the crime happen? – GOV.UK";
  }

  async completeWhenWillTheCrimeHappenPage(value: string) {
    await this.assertPageTitle(await this.expectedPageTitle());

    switch (value) {
      case 'In the next 24 hours':
        await this.selectRadioOrCheckOptionWithText('In the next 24 hours');
        break;
      case 'Date more than 24 hours in the future':
        await this.selectRadioOrCheckOptionWithText('Date more than 24 hours in the future');
        break;
      case "I don't know":
        await this.selectRadioOrCheckOptionWithText("I don't know");
        break;
      default:
        throw new Error(`Invalid when will crime happen: ${value}`);
    }
    await this.clickContinueButton();
  }
}
