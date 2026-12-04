import { basePage } from './base-page';


import type { Locator, Page } from '@playwright/test';

export class pafWhatAreTheTrainDetailsPage extends basePage {
  readonly trainCompany: Locator;
  readonly trainCountryDeparture: Locator;
  readonly stationDeparture: Locator;
  readonly stationArrival: Locator;
  readonly stationDepartureTime: Locator;
  readonly stationArrivalTime: Locator;

  constructor(page: Page) {
    super(page);
    this.trainCompany = page.locator('#train-company');
    this.trainCountryDeparture = page.locator('#train-country-departure');
    this.stationDeparture = page.locator('#station-departure');
    this.stationArrival = page.locator('#station-arrival');
    this.stationDepartureTime = page.locator('#station-departure-time');
    this.stationArrivalTime = page.locator('#station-arrival-time');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What are the train details? – GOV.UK"
      : "What are the train details? – GOV.UK";
  }
  readonly pageHeading = this.headerText;

  async completeWhatAreTheTrainDetailsPage(testTrainCompany: string, testCountry: string, testText: string, testDepartureTime: string, testArrivalTime: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.trainCompany, testTrainCompany);
    await this.clearAndEnterTextInElement(this.trainCountryDeparture, testCountry);
    await this.clearAndEnterTextInElement(this.stationDeparture, testText);
    await this.clearAndEnterTextInElement(this.stationArrival, testText);
    await this.clearAndEnterTextInElement(this.stationDepartureTime, testDepartureTime);
    await this.clearAndEnterTextInElement(this.stationArrivalTime, testArrivalTime);
    await this.clickContinueButton();
  }
}
