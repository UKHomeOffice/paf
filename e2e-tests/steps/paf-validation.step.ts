import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { Pages, test } from '../fixture/fixtures';
import { DataTable } from '@cucumber/cucumber';

export const { Given, Then, When } = createBdd(test);

async function assertErrorSummary(pages: Pages, expectedErrorArray: string[]) {
    const actualText = await pages.basePage.getErrorSummaryListText();
    const actualErrorArray = actualText!
        .replaceAll('\t', '') // remove ALL tabs
        .trim()             // remove leading/trailing whitespace
        .split(/\r?\n/);    // handle all newline types

    expect(actualErrorArray).toEqual(expectedErrorArray);
}

/// ******************************************************** Start ********************************************************
Then('I should see {string} error message displayed', async ({ pages }, expectedErrorMessage: string) => {
    const actualErrorMessageLocator = await pages.basePage.getThereIsAProblemTextErrorText();
    expect(expectedErrorMessage).toEqual(actualErrorMessageLocator!);
});

Then('I should see {string} error summary', async ({ pages }, expectedErrorMessage: string) => {
    await assertErrorSummary(pages, expectedErrorMessage.trim().split('¬'));
});

Then('I should see the following error summary:', async ({ pages }, expectedErrorMessages: string) => {
    await assertErrorSummary(pages, expectedErrorMessages.trim().split(/\r?\n/));
});

When('I select {string} for {string} page', async ({ pages }, option: string, pageName: string) => {
    switch (pageName) {
        case "What is the crime you are reporting?":
            await pages.pafCrimeTypePage.selectRadioOrCheckOptionWithText(option);
            break;

        default:
            throw new Error(`Page "${pageName}" is not handled in the step definition.`);
    }
});

When('I choose to select {string} and enter {string} characters in {string} page', async ({ pages }, option: string, charLenght: string, pageName: string) => {
    switch (pageName) {
        case "When is the crime happening?":
            var value = pages.pafCrimeWhenCrimeHappenedPage.generateRandomAlphabetString(parseInt(charLenght));
            if (option === 'Happening now') {
                await pages.pafCrimeWhenCrimeHappenedPage.selectRadioOrCheckOptionWithText('Happening now');
                await pages.pafCrimeWhenCrimeHappenedPage.clearAndEnterTextInElement(pages.pafCrimeWhenCrimeHappenedPage.happeningNowInfo, value);
            }
            if (option === 'Ongoing') {
                await pages.pafCrimeWhenCrimeHappenedPage.selectRadioOrCheckOptionWithText('Ongoing');
                await pages.pafCrimeWhenCrimeHappenedPage.clearAndEnterTextInElement(pages.pafCrimeWhenCrimeHappenedPage.ongoingInfo, value);
            }
            if (option === 'Already happened') {
                await pages.pafCrimeWhenCrimeHappenedPage.selectRadioOrCheckOptionWithText('Already happened');
                await pages.pafCrimeWhenCrimeHappenedPage.clearAndEnterTextInElement(pages.pafCrimeWhenCrimeHappenedPage.alreadyHappenedInfo, value);
            }
            break;

        default:
            throw new Error(`Page "${pageName}" is not handled in the step definition.`);
    }
});


When('I complete the {string} fields by entering {string} characters in Make, Model, Colour and Registration number fields', async ({ pages }, pageName: string, charLength: string) => {
    var charLengthvalue = pages.basePage.generateRandomAlphabetString(parseInt(charLength));
    switch (pageName) {
        case "What are the vehicle details?":

            await pages.pafCrimeTransportVehicleDetailsPage.clearAndEnterTextInElement(pages.pafCrimeTransportVehicleDetailsPage.vehicleMake, charLengthvalue);
            await pages.pafCrimeTransportVehicleDetailsPage.clearAndEnterTextInElement(pages.pafCrimeTransportVehicleDetailsPage.vehicleModel, charLengthvalue);
            await pages.pafCrimeTransportVehicleDetailsPage.clearAndEnterTextInElement(pages.pafCrimeTransportVehicleDetailsPage.vehicleColour, charLengthvalue);
            await pages.pafCrimeTransportVehicleDetailsPage.clearAndEnterTextInElement(pages.pafCrimeTransportVehicleDetailsPage.vehicleRegistration, charLengthvalue);
            break;

        default:
            throw new Error(`Page "${pageName}" is not handled in the step definition.`);
    }
});


When('I complete the {string} fields by entering {string} characters in Make, Model, Colour and Registration number fields and leave Country field empty', async ({ pages }, pageName: string, charLength: string) => {
    var charLengthvalue = pages.basePage.generateRandomAlphabetString(parseInt(charLength));
    switch (pageName) {
        case "What are the boat details?":
            await pages.pafCrimeTransportBoatDetailsPage.clearAndEnterTextInElement(pages.pafCrimeTransportBoatDetailsPage.name, charLengthvalue);
            await pages.pafCrimeTransportBoatDetailsPage.clearAndEnterTextInElement(pages.pafCrimeTransportBoatDetailsPage.countryOfDeparture, '');
            await pages.pafCrimeTransportBoatDetailsPage.clearAndEnterTextInElement(pages.pafCrimeTransportBoatDetailsPage.portOfDeparture, charLengthvalue);
            await pages.pafCrimeTransportBoatDetailsPage.clearAndEnterTextInElement(pages.pafCrimeTransportBoatDetailsPage.portOfArrival, charLengthvalue);
            await pages.pafCrimeTransportBoatDetailsPage.clearAndEnterTextInElement(pages.pafCrimeTransportBoatDetailsPage.timeOfDeparture, charLengthvalue);
            await pages.pafCrimeTransportBoatDetailsPage.clearAndEnterTextInElement(pages.pafCrimeTransportBoatDetailsPage.timeOfArrival, charLengthvalue);
            break;

        default:
            throw new Error(`Page "${pageName}" is not handled in the step definition.`);
    }
});