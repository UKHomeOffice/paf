import { basePage } from './base-page';

import type { Locator, Page } from '@playwright/test';

export class pafWhatAreTheBoatDetailsPage extends basePage {


  readonly name: Locator;
  readonly countryOfDeparture: Locator;
  readonly portOfDeparture: Locator;
  readonly portOfArrival: Locator;
  readonly timeOfDeparture: Locator;
  readonly timeOfArrival: Locator;

  constructor(page: Page) {
    super(page);
    this.name = page.locator('#boat-name');
    this.countryOfDeparture = page.locator('#boat-country-departure');
    this.portOfDeparture = page.locator('#port-departure');
    this.portOfArrival = page.locator('#port-arrival');
    this.timeOfDeparture = page.locator('#port-departure-time');
    this.timeOfArrival = page.locator('#port-arrival-time');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What are the boat details? – GOV.UK"
      : "What are the boat details? – GOV.UK";
  }
  readonly pageHeading = this.headerText;

  async completeWhatAreTheBoatDetailsPage(testText: string, testCountry: string, testDepartureTime: string, testArrivalTime: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.name, testText);
    await this.clearAndEnterTextInElement(this.countryOfDeparture, testCountry);
    await this.clearAndEnterTextInElement(this.portOfDeparture, testText);
    await this.clearAndEnterTextInElement(this.portOfArrival, testText);
    await this.clearAndEnterTextInElement(this.timeOfDeparture, testDepartureTime);
    await this.clearAndEnterTextInElement(this.timeOfArrival, testArrivalTime);
    await this.clickContinueButton();
  }
}
