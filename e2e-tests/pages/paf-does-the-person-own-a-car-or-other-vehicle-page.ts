import { basePage } from './base-page';

export class pafDoesThePersonOwnACarOrOtherVehiclePage extends basePage {
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Does the person own a car or other vehicle? – GOV.UK"
      : "Does the person own a car or other vehicle? – GOV.UK";
  }

  async completeDoesThePersonOwnACarOrOtherVehiclePage(value: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.selectRadioOrCheckOptionWithText(value);
    await this.clickContinueButton();
  }
}
