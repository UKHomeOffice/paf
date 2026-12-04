import { basePage } from './base-page';


import type { Locator, Page } from '@playwright/test';

export class pafWhatAreTheAeroplaneDetailsPage extends basePage {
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

  async completeWhatAreTheAeroplaneDetailsPage(testAirline: string, testFlightNumber: string, testCountry: string, testText: string, testDepartureTime: string, testArrivalTime: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.airlineCompany, testAirline);
    await this.clearAndEnterTextInElement(this.airlineFlightNumber, testFlightNumber);
    await this.clearAndEnterTextInElement(this.airlineCountryDeparture, testCountry);
    await this.clearAndEnterTextInElement(this.airportDeparture, testText);
    await this.clearAndEnterTextInElement(this.airportArrival, testText);
    await this.clearAndEnterTextInElement(this.airportDepartureTime, testDepartureTime);
    await this.clearAndEnterTextInElement(this.airportArrivalTime, testArrivalTime);
    await this.clickContinueButton();
  }
}
