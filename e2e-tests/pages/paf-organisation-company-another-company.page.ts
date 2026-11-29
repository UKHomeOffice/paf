import { Locator, Page } from 'playwright-core';
import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

export class pafDoYouWantToTellUsAboutAnotherCompanyBusinessOrEducationProviderThatIsInvolvedInTheSameCrimePage extends basePage {
  readonly anotherTextArea: Locator;

  constructor(page: Page) {
    super(page);
    this.anotherTextArea = page.locator("textarea[id='another-company-yes']");
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Do you want to tell us about another company, business or education provider that is involved in the same crime? – GOV.UK"
      : "Do you want to tell us about another company, business or education provider that is involved in the same crime? – GOV.UK";
  }

  async answerAnotherOrganisationInvolved(value: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.selectRadioOrCheckOptionWithText(value);
    await this.clearAndEnterTextInElement(this.anotherTextArea, c.TEXT);
    await this.clickContinueButton();
  }
}
