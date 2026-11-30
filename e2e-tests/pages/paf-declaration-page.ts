import { basePage } from './base-page';

export class pafDeclarationPage extends basePage {
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Declaration – GOV.UK"
      : "Declaration – GOV.UK";
  }

  async submitApplication() {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clickSubmitButton();
  }
}
