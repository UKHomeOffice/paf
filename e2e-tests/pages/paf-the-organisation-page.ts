import { basePage } from './base-page';

export class pafTheOrganisationPage extends basePage {
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: The Organisation – GOV.UK"
      : "The Organisation – GOV.UK";
  }
  readonly pageHeading = this.headerText;

  async completeTheOrganisationPage(value: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.selectRadioOrCheckOptionWithText(value);
    await this.clickContinueButton();
  }
}
