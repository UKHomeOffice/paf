import { basePage } from './base-page';
import type { Locator, Page } from '@playwright/test';

export class pafAdditionalPeoplePage extends basePage {
  readonly tableHeader: Locator;

  constructor(page: Page) {
    super(page);
    this.tableHeader = page.locator('[class="govuk-table__header data-col"]');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Additional People – GOV.UK"
      : "Additional People – GOV.UK";
  }

  async completeAdditionalPeoplePage() {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clickContinueButton();
  }

  async getTableHeaderText(postion: number): Promise<string> {
    return await this.tableHeader.nth(postion).textContent() ?? '';
  }

  async selectAddtionalPerson() {
    await this.page.getByRole('link', { name: 'Add another person' }).click();
  }
}

// const first = await this.tableHeader.nth(0).textContent() ?? '';
// const second = await this.tableHeader.nth(1).textContent() ?? '';