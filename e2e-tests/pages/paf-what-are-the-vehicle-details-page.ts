import { basePage } from './base-page';

import type { Locator, Page } from '@playwright/test';

export class pafWhatAreTheVehicleDetailsPage extends basePage {
  readonly vehicleModel: Locator;
  readonly vehicleMake: Locator;
  readonly vehicleColour: Locator;
  readonly vehicleRegistration: Locator;

  constructor(page: Page) {
    super(page);
    this.vehicleModel = page.locator('#vehicle-model');
    this.vehicleMake = page.locator('#vehicle-make');
    this.vehicleColour = page.locator('#vehicle-colour');
    this.vehicleRegistration = page.locator('#vehicle-registration');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What are the vehicle details? – GOV.UK"
      : "What are the vehicle details? – GOV.UK";
  }

  async completeWhatAreTheVehicleDetailsPage(testText: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    for (const field of [this.vehicleModel, this.vehicleMake, this.vehicleColour, this.vehicleRegistration]) {
      if (await field.count()) {
        await field.fill(testText);
      }
    }
    await this.clickContinueButton();
  }
}
