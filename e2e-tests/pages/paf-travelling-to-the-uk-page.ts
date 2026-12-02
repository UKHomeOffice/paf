import { basePage } from './base-page';


export class pafTravellingToTheUKPage extends basePage {

  readonly personCountryTravellingFromBox = this.page.locator('#report-person-location-travel-to-uk-country');
  readonly personTravellingHowBox = this.page.locator('#report-person-location-travel-to-uk-how');
  readonly personWhereInUkWillArriveBox = this.page.locator('#report-person-location-travel-to-uk-where');

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Travelling to the UK – GOV.UK"
      : "Travelling to the UK – GOV.UK";
  }

  async completeTravellingToTheUKPage(testCountry: string, testTravelDetails: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.personCountryTravellingFromBox.fill(testCountry);
    await this.page.keyboard.press('Tab');
    await this.personTravellingHowBox.fill(testTravelDetails);
    await this.personWhereInUkWillArriveBox.fill(testTravelDetails);
    await this.clickContinueButton();
  }

}
