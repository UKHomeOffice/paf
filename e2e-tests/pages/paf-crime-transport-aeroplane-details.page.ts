import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

import type { Locator, Page } from '@playwright/test';

export class pafCrimeTransportAeroplaneDetailsPage extends basePage {
  readonly airlineCompany: Locator;
  readonly airlineFlightNumber: Locator;
  readonly airlineCountryDeparture: Locator;
  readonly airportDeparture: Locator;
  readonly airportArrival: Locator;
  readonly airportDepartureTime: Locator;
  readonly airportArrivalTime: Locator;

  constructor(page: Page) {
    super(page);
    this.airlineCompany = page.locator('#airline-company');
    this.airlineFlightNumber = page.locator('#airline-flight-number');
    this.airlineCountryDeparture = page.locator('#airline-country-departure');
    this.airportDeparture = page.locator('#airport-departure');
    this.airportArrival = page.locator('#airport-arrival');
    this.airportDepartureTime = page.locator('#airport-departure-time');
    this.airportArrivalTime = page.locator('#airport-arrival-time');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What are the aeroplane details? – GOV.UK"
      : "What are the aeroplane details? – GOV.UK";
  }
  readonly pageHeading = this.headerText;

  async answerAeroplaneDetails() {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.airlineCompany, c.AIRLINE);
    await this.clearAndEnterTextInElement(this.airlineFlightNumber, c.FLIGHT_NUMBER);
    await this.clearAndEnterTextInElement(this.airlineCountryDeparture, c.COUNTRY);
    await this.clearAndEnterTextInElement(this.airportDeparture, c.TEXT);
    await this.clearAndEnterTextInElement(this.airportArrival, c.TEXT);
    await this.clearAndEnterTextInElement(this.airportDepartureTime, c.DEPARTURE_TIME);
    await this.clearAndEnterTextInElement(this.airportArrivalTime, c.ARRIVAL_TIME);
    await this.clickContinueButton();
  }
}
