import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';
import type { Locator, Page } from '@playwright/test';

export class pafCrimeTransportBoatDetailsPage extends basePage {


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

  async answerBoatDetails() {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clearAndEnterTextInElement(this.name, c.TEXT);
    await this.clearAndEnterTextInElement(this.countryOfDeparture, c.COUNTRY);
    await this.clearAndEnterTextInElement(this.portOfDeparture, c.TEXT);
    await this.clearAndEnterTextInElement(this.portOfArrival, c.TEXT);
    await this.clearAndEnterTextInElement(this.timeOfDeparture, c.DEPARTURE_TIME);
    await this.clearAndEnterTextInElement(this.timeOfArrival, c.ARRIVAL_TIME);
    await this.clickContinueButton();
  }
}
