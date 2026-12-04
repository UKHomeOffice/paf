import { basePage } from './base-page';

export class pafDoesTheCrimeInvolveAnyVehiclesTransportOrTravelPage extends basePage {
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Does the crime involve any vehicles, transport or travel? – GOV.UK"
      : "Does the crime involve any vehicles, transport or travel? – GOV.UK";
  }
  readonly pageHeading = this.headerText;

  async completeDoesTheCrimeInvolveAnyVehiclesTransportOrTravelPage(transport: string) {
    await this.assertPageTitle(await this.expectedPageTitle());

    switch (transport) {
      case "I don't know":
        return this.crimeTransportIdontKnowAnswer();
      case 'No':
        return this.crimeTransportNoAnswer();
      case 'Vehicle':
        await this.selectRadioOrCheckOptionWithText('Yes');
        await this.crimeTransportVehicleAnswer();
        break;
      case 'Boat':
        await this.selectRadioOrCheckOptionWithText('Yes');
        await this.crimeTransportBoatAnswer();
        break;
      case 'Train':
        await this.selectRadioOrCheckOptionWithText('Yes');
        await this.crimeTransportTrainAnswer();
        break;
      case 'Aeroplane':
        await this.selectRadioOrCheckOptionWithText('Yes');
        await this.crimeTransportAeroplaneAnswer();
        break;
      case 'All':
        await this.selectRadioOrCheckOptionWithText('Yes');
        await this.crimeTransportVehicleAnswer();
        await this.crimeTransportBoatAnswer();
        await this.crimeTransportTrainAnswer();
        await this.crimeTransportAeroplaneAnswer();
        break;
      case 'Vehicle, Train':
        await this.selectRadioOrCheckOptionWithText('Yes');
        await this.crimeTransportVehicleAnswer();
        await this.crimeTransportTrainAnswer();
        break;
      case 'Boat, Train, Vehicle':
        await this.selectRadioOrCheckOptionWithText('Yes');
        await this.crimeTransportBoatAnswer();
        await this.crimeTransportTrainAnswer();
        await this.crimeTransportVehicleAnswer();
        break;
      default:
        throw new Error(`Invalid transport type: ${transport}`);
    }

    await this.clickContinueButton();
  }

  async crimeTransportVehicleAnswer() {
    await this.selectRadioOrCheckOptionWithText('Vehicle');
  }

  async crimeTransportBoatAnswer() {
    await this.selectRadioOrCheckOptionWithText('Boat');
  }

  async crimeTransportTrainAnswer() {
    await this.selectRadioOrCheckOptionWithText('Train');
  }

  async crimeTransportAeroplaneAnswer() {
    await this.selectRadioOrCheckOptionWithText('Aeroplane');
  }

  async crimeTransportIdontKnowAnswer() {
        await this.selectRadioOrCheckOptionWithText("I don't know");
    await this.clickContinueButton();
  }
  
  async crimeTransportNoAnswer() {
    await this.selectRadioOrCheckOptionWithText('No');
    await this.clickContinueButton();
  }
}
