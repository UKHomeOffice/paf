import { basePage } from './base-page';

export class pafWhatTypeOfAddressIsItPage extends basePage {
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What type of address is it? – GOV.UK"
      : "What type of address is it? – GOV.UK";
  }

  async completeWhatTypeOfAddressIsItPage(value: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.selectRadioOrCheckOptionWithText(value.toLowerCase() === 'relative' ? "Relative's address" : value);
    await this.clickContinueButton();
  }
}
