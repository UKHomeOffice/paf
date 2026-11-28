import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

import type { Locator, Page } from '@playwright/test';

export class pafCrimeTransportTrainDetailsPage extends basePage {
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

  async answerTrainDetails() {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.trainCompany, c.TRAIN_COMPANY);
    await this.clearAndEnterTextInElement(this.trainCountryDeparture, c.COUNTRY);
    await this.clearAndEnterTextInElement(this.stationDeparture, c.TEXT);
    await this.clearAndEnterTextInElement(this.stationArrival, c.TEXT);
    await this.clearAndEnterTextInElement(this.stationDepartureTime, c.DEPARTURE_TIME);
    await this.clearAndEnterTextInElement(this.stationArrivalTime, c.ARRIVAL_TIME);
    await this.clickContinueButton();
  }
}
