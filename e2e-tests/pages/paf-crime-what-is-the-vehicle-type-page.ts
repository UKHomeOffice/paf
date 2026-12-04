import { basePage } from './base-page';

export class pafCrimeWhatIsTheVehicleTypePage extends basePage {
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What is the vehicle type? – GOV.UK"
      : "What is the vehicle type? – GOV.UK";
  }
  readonly pageHeading = this.headerText;

  async completeCrimeWhatIsTheVehicleTypePage(vehicleType: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    const parentLabel = this.vehicleParentLabel(vehicleType);

    if (parentLabel) {
      await this.selectRadioOrCheckOptionWithText(parentLabel);
    }
    await this.selectRadioOrCheckOptionWithText(vehicleType);
    await this.clickContinueButton();
  }

  private vehicleParentLabel(vehicleType: string) {
    if (['Car transporter'].includes(vehicleType)) return 'Car';
    if (['HGV canvas sided', 'HGV flatbed', 'HGV hard sided', 'HGV refrigerated', 'HGV tanker'].includes(vehicleType)) return 'HGV';
    if (['Lorry and drag'].includes(vehicleType)) return 'Lorry';
    if (['Van and trailer', 'Van (other)', '7.5 tonne van'].includes(vehicleType)) return 'Van';
    return '';
  }
}
