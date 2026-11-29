import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

import type { Locator, Page } from '@playwright/test';

export class pafPersonTransportVehicleDetailsPage extends basePage {
  readonly make: Locator;
  readonly model: Locator;
  readonly colour: Locator;
  readonly registrationNumber: Locator;
  readonly anythingElse: Locator;

  constructor(page: Page) {
    super(page);
    this.make = page.locator('#report-person-transport-make');
    this.model = page.locator('#report-person-transport-model');
    this.colour = page.locator('#report-person-transport-colour');
    this.registrationNumber = page.locator('#report-person-transport-registration');
    this.anythingElse = page.locator('#report-person-transport-other');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What are the vehicle's details? – GOV.UK"
      : "What are the vehicle's details? – GOV.UK";
  }

  async answerPersonVehicleDetails() {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.make, c.TEXT);
    await this.clearAndEnterTextInElement(this.model, c.TEXT);
    await this.clearAndEnterTextInElement(this.colour, c.TEXT);
    await this.clearAndEnterTextInElement(this.registrationNumber, c.TEXT);
    await this.clearAndEnterTextInElement(this.anythingElse, c.TEXT);
    await this.clickContinueButton();
  }
}
