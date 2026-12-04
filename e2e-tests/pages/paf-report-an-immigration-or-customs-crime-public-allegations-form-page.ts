import { basePage } from './base-page';
import { Locator, Page } from '@playwright/test';

export class pafReportAnImmigrationOrCustomsCrimePublicAllegationsFormPage extends basePage {

  readonly startNowButton: Locator;
  readonly acceptCookiesButton: Locator;
  readonly hideCookiesMessageButton: Locator;

  constructor(page: Page) {
    super(page);
    this.startNowButton = page.locator('input[value="Start Now"]');
    this.acceptCookiesButton = page.locator('#accept-cookies-button');
    this.hideCookiesMessageButton = (page.locator('#hide-accept-cookie-banner'));
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Report an immigration or customs crime – Public Allegations Form – GOV.UK"
      : "Report an immigration or customs crime – Public Allegations Form – GOV.UK";
  }

  async openPaf() {
    await this.page.goto('/');

    if (await this.acceptCookiesButton.isVisible()) {
      await this.acceptCookiesButton.click();
    }

    if (await this.hideCookiesMessageButton.isVisible()) {
      await this.hideCookiesMessageButton.click();
    }
  }

  async completepafReportAnImmigrationOrCustomsCrimePublicAllegationsFormPage() {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.startNowButton.click();
  }
}
