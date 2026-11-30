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
            await pages.pafWhatIsTheCrimeYouAreReportingPage.selectRadioOrCheckOptionWithText(option);
            break;

        default:
            throw new Error(`Page "${pageName}" is not handled in the step definition.`);
    }
});

When('I choose to select {string} and enter {string} characters in {string} page', async ({ pages }, option: string, charLenght: string, pageName: string) => {
    switch (pageName) {
        case "When is the crime happening?":
            var value = pages.pafWhenIsTheCrimeHappeningPage.generateRandomAlphabetString(parseInt(charLenght));
            if (option === 'Happening now') {
                await pages.pafWhenIsTheCrimeHappeningPage.selectRadioOrCheckOptionWithText('Happening now');
                await pages.pafWhenIsTheCrimeHappeningPage.clearAndEnterTextInElement(pages.pafWhenIsTheCrimeHappeningPage.happeningNowInfo, value);
            }
            if (option === 'Ongoing') {
                await pages.pafWhenIsTheCrimeHappeningPage.selectRadioOrCheckOptionWithText('Ongoing');
                await pages.pafWhenIsTheCrimeHappeningPage.clearAndEnterTextInElement(pages.pafWhenIsTheCrimeHappeningPage.ongoingInfo, value);
            }
            if (option === 'Already happened') {
                await pages.pafWhenIsTheCrimeHappeningPage.selectRadioOrCheckOptionWithText('Already happened');
                await pages.pafWhenIsTheCrimeHappeningPage.clearAndEnterTextInElement(pages.pafWhenIsTheCrimeHappeningPage.alreadyHappenedInfo, value);
            }
            break;

        default:
            throw new Error(`Page "${pageName}" is not handled in the step definition.`);
    }
});


When('I complete the {string} fields by entering {string} characters in Make, Model, Colour and Registration number fields', async ({ pages }, pageName: string, charLength: string) => {
    var charLengthvalue = pages.basePage.generateRandomAlphabetString(parseInt(charLength));
    await pages.pafWhatAreTheVehicleDetailsPage.clearAndEnterTextInElement(pages.pafWhatAreTheVehicleDetailsPage.vehicleMake, charLengthvalue);
    await pages.pafWhatAreTheVehicleDetailsPage.clearAndEnterTextInElement(pages.pafWhatAreTheVehicleDetailsPage.vehicleModel, charLengthvalue);
    await pages.pafWhatAreTheVehicleDetailsPage.clearAndEnterTextInElement(pages.pafWhatAreTheVehicleDetailsPage.vehicleColour, charLengthvalue);
    await pages.pafWhatAreTheVehicleDetailsPage.clearAndEnterTextInElement(pages.pafWhatAreTheVehicleDetailsPage.vehicleRegistration, charLengthvalue);
});


When('I complete the {string} fields by entering {string} characters in Make, Model, Colour and Registration number fields and leave Country field empty', async ({ pages }, pageName: string, charLength: string) => {
    var charLengthvalue = pages.basePage.generateRandomAlphabetString(parseInt(charLength));
    await pages.pafWhatAreTheBoatDetailsPage.clearAndEnterTextInElement(pages.pafWhatAreTheBoatDetailsPage.name, charLengthvalue);
    await pages.pafWhatAreTheBoatDetailsPage.clearAndEnterTextInElement(pages.pafWhatAreTheBoatDetailsPage.countryOfDeparture, '');
    await pages.pafWhatAreTheBoatDetailsPage.clearAndEnterTextInElement(pages.pafWhatAreTheBoatDetailsPage.portOfDeparture, charLengthvalue);
    await pages.pafWhatAreTheBoatDetailsPage.clearAndEnterTextInElement(pages.pafWhatAreTheBoatDetailsPage.portOfArrival, charLengthvalue);
    await pages.pafWhatAreTheBoatDetailsPage.clearAndEnterTextInElement(pages.pafWhatAreTheBoatDetailsPage.timeOfDeparture, charLengthvalue);
    await pages.pafWhatAreTheBoatDetailsPage.clearAndEnterTextInElement(pages.pafWhatAreTheBoatDetailsPage.timeOfArrival, charLengthvalue);
});

When('I complete the {string} fields by entering {string} characters in Departure station, Arrival station, Time of departure and Time of arrival fields and leave Country of departure field empty', async ({ pages }, pageName: string, charLength: string) => {
    var charLengthvalue = pages.basePage.generateRandomAlphabetString(parseInt(charLength));
    await pages.pafWhatAreTheTrainDetailsPage.clearAndEnterTextInElement(pages.pafWhatAreTheTrainDetailsPage.trainCountryDeparture, '');
    await pages.pafWhatAreTheTrainDetailsPage.clearAndEnterTextInElement(pages.pafWhatAreTheTrainDetailsPage.stationDeparture, charLengthvalue);
    await pages.pafWhatAreTheTrainDetailsPage.clearAndEnterTextInElement(pages.pafWhatAreTheTrainDetailsPage.stationArrival, charLengthvalue);
    await pages.pafWhatAreTheTrainDetailsPage.clearAndEnterTextInElement(pages.pafWhatAreTheTrainDetailsPage.stationDepartureTime, charLengthvalue);
    await pages.pafWhatAreTheTrainDetailsPage.clearAndEnterTextInElement(pages.pafWhatAreTheTrainDetailsPage.stationArrivalTime, charLengthvalue);
});

When('I complete the {string} fields by entering {string} characters in Airline company, Flight number, Airport of departure, Airport of arrival, Time of departure and Time of arrival fields and leave Country of departure field empty', async ({ pages }, pageName: string, charLength: string) => {
    var charLengthvalue = pages.basePage.generateRandomAlphabetString(parseInt(charLength));
    await pages.pafWhatAreTheAeroplaneDetailsPage.clearAndEnterTextInElement(pages.pafWhatAreTheAeroplaneDetailsPage.airlineCompany, charLengthvalue);
    await pages.pafWhatAreTheAeroplaneDetailsPage.clearAndEnterTextInElement(pages.pafWhatAreTheAeroplaneDetailsPage.airlineFlightNumber, charLengthvalue);
    await pages.pafWhatAreTheAeroplaneDetailsPage.clearAndEnterTextInElement(pages.pafWhatAreTheAeroplaneDetailsPage.airlineCountryDeparture, '');
    await pages.pafWhatAreTheAeroplaneDetailsPage.clearAndEnterTextInElement(pages.pafWhatAreTheAeroplaneDetailsPage.airportDeparture, charLengthvalue);
    await pages.pafWhatAreTheAeroplaneDetailsPage.clearAndEnterTextInElement(pages.pafWhatAreTheAeroplaneDetailsPage.airportArrival, charLengthvalue);
    await pages.pafWhatAreTheAeroplaneDetailsPage.clearAndEnterTextInElement(pages.pafWhatAreTheAeroplaneDetailsPage.airportDepartureTime, charLengthvalue);
    await pages.pafWhatAreTheAeroplaneDetailsPage.clearAndEnterTextInElement(pages.pafWhatAreTheAeroplaneDetailsPage.airportArrivalTime, charLengthvalue);
});

When('I complete the {string} field by selecting {string} option and enter {string} characters in text area field', async ({ pages }, pageName: string, option: string, charLength: string) => {
    var charLengthvalue = pages.basePage.generateRandomAlphabetString(parseInt(charLength));

    await pages.pafTellUsWhichOfTheFollowingTheCrimeInvolvesPage.selectRadioOrCheckOptionWithText(option);
    switch (pageName) {
        case 'Tell us which of the following the crime involves:':
            if (option === 'Freight or cargo') {
                await pages.pafTellUsWhichOfTheFollowingTheCrimeInvolvesPage.clearAndEnterTextInElement(pages.pafTellUsWhichOfTheFollowingTheCrimeInvolvesPage.freightTextArea, charLengthvalue);
                break;
            } else if (option === 'Express mail/courier') {
                await pages.pafTellUsWhichOfTheFollowingTheCrimeInvolvesPage.clearAndEnterTextInElement(pages.pafTellUsWhichOfTheFollowingTheCrimeInvolvesPage.expressMailCourierTextArea, charLengthvalue);
                break;
            } else if (option === 'Post') {
                await pages.pafTellUsWhichOfTheFollowingTheCrimeInvolvesPage.clearAndEnterTextInElement(pages.pafTellUsWhichOfTheFollowingTheCrimeInvolvesPage.postTextArea, charLengthvalue);
                break;
            } else {
                throw new Error(`Unhandled option: ${option}`);
            }
        case 'Do you want to tell us about another company, business or education provider that is involved in the same crime?':
            await pages.pafDoYouWantToTellUsAboutAnotherCompanyBusinessOrEducationProviderThatIsInvolvedInTheSameCrimePage.clearAndEnterTextInElement(pages.pafDoYouWantToTellUsAboutAnotherCompanyBusinessOrEducationProviderThatIsInvolvedInTheSameCrimePage.anotherTextArea, charLengthvalue);
            break;
        default:
            throw new Error(`Unhandled page: ${pageName}`);
    }
});

When('I complete the {string} field by selecting {string} option and entering {string} characters in all text area field and leave Country of departure field empty', async ({ pages }, pageName: string, option: string, charLength: string) => {
    var charLengthvalue = pages.basePage.generateRandomAlphabetString(parseInt(charLength));

    switch (pageName) {
        case 'Do you know where the crime takes place, took place or will take place?':
            await pages.pafDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage.selectRadioOrCheckOptionWithText(option);
            await pages.pafDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage.clearAndEnterTextInElement(pages.pafDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage.crimeLocationCountry, '');
            await pages.pafDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage.clearAndEnterTextInElement(pages.pafDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage.crimeLocationAddressLine1, charLengthvalue);
            await pages.pafDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage.clearAndEnterTextInElement(pages.pafDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage.crimeLocationAddressLine2, charLengthvalue);
            await pages.pafDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage.clearAndEnterTextInElement(pages.pafDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage.crimeLocationAddressTown, charLengthvalue);
            await pages.pafDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage.clearAndEnterTextInElement(pages.pafDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage.crimeLocationAddressCounty, charLengthvalue);
            await pages.pafDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage.clearAndEnterTextInElement(pages.pafDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage.crimeLocationAddressPostcode, charLengthvalue);
            await pages.pafDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage.clearAndEnterTextInElement(pages.pafDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage.crimeLocationAddressPostcode, charLengthvalue);
            await pages.pafDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage.clearAndEnterTextInElement(pages.pafDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage.crimeLocationPhone, charLengthvalue);
            break;
        case 'Do you want to tell us about another location where the crime is taking place?':
            await pages.pafDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage.selectRadioOrCheckOptionWithText(option);
            await pages.pafDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage.clearAndEnterTextInElement(pages.pafDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage.crimeAnotherLocationCountry, '');
            await pages.pafDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage.clearAndEnterTextInElement(pages.pafDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage.crimeAnotherLocationAddressLine1, charLengthvalue);
            await pages.pafDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage.clearAndEnterTextInElement(pages.pafDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage.crimeAnotherLocationAddressLine2, charLengthvalue);
            await pages.pafDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage.clearAndEnterTextInElement(pages.pafDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage.crimeAnotherLocationAddressTown, charLengthvalue);
            await pages.pafDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage.clearAndEnterTextInElement(pages.pafDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage.crimeAnotherLocationAddressCounty, charLengthvalue);
            await pages.pafDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage.clearAndEnterTextInElement(pages.pafDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage.crimeAnotherLocationAddressPostcode, charLengthvalue);
            await pages.pafDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage.clearAndEnterTextInElement(pages.pafDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage.crimeAnotherLocationAddressPostcode, charLengthvalue);
            await pages.pafDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage.clearAndEnterTextInElement(pages.pafDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage.crimeAnotherLocationPhone, charLengthvalue);
            break;

        default:
            throw new Error(`Page doesn't match the option: ${pageName}`);
    }
});


When('I complete the {string} fields by entering {string} characters in First name, Family name and then {string} characters in the Other name field', async ({ pages }, pageName: string, charLengthvalue1: string, charLengthvalue2: string) => {
    var charLengthvalue1 = pages.basePage.generateRandomAlphabetString(parseInt(charLengthvalue1));
    var charLengthvalue2 = pages.basePage.generateRandomAlphabetString(parseInt(charLengthvalue2));

    await pages.pafPersonNamePage.clearAndEnterTextInElement(pages.pafPersonNamePage.firstName, charLengthvalue1);
    await pages.pafPersonNamePage.clearAndEnterTextInElement(pages.pafPersonNamePage.familyName, charLengthvalue1);
    await pages.pafPersonNamePage.clearAndEnterTextInElement(pages.pafPersonNamePage.otherName, charLengthvalue2);
});

When('I complete the {string} field by entering invaild date of birth {string} in the field', async ({ pages }, pageName: string, value: string) => {
    switch (pageName) {
        case "What is the person's date of birth?":
            await pages.pafPersonDobPage.enterDateOrDob(value);
            break;
        case "What is your date of birth?":
            await pages.pafWhatIsYourDateOfBirthPage.enterDateOrDob(value);
            break;
        default:
            throw new Error(`Page doesn't match the option: ${pageName}`);
    }
});

When('I complete the {string} field by entering {string} characters in Passport numbers, Identity card numbers and National insurance number or equivalent fields', async ({ pages }, pageName: string, charLengthvalue: string) => {
    var charLengthvalue = pages.basePage.generateRandomAlphabetString(parseInt(charLengthvalue));

    await pages.pafPersonIdPage.clearAndEnterTextInElement(pages.pafPersonIdPage.reportPersonPassport, charLengthvalue);
    await pages.pafPersonIdPage.clearAndEnterTextInElement(pages.pafPersonIdPage.reportPersonId, charLengthvalue);
    await pages.pafPersonIdPage.clearAndEnterTextInElement(pages.pafPersonIdPage.reportPersonNi, charLengthvalue);
});

When('I complete the {string} field by entering {string} characters in Address line one, Address line two, Town or city, County and Postcode fields', async ({ pages }, pageName: string, charLengthvalue: string) => {
    var charLengthvalue = pages.basePage.generateRandomAlphabetString(parseInt(charLengthvalue));
    switch (pageName) {
        case "What is the person's address (UK)?":
            await pages.pafWhatIsThePersonsAddressUKPage.clearAndEnterTextInElement(pages.pafWhatIsThePersonsAddressUKPage.addressLineOne, charLengthvalue);
            await pages.pafWhatIsThePersonsAddressUKPage.clearAndEnterTextInElement(pages.pafWhatIsThePersonsAddressUKPage.addressLineTwo, charLengthvalue);
            await pages.pafWhatIsThePersonsAddressUKPage.clearAndEnterTextInElement(pages.pafWhatIsThePersonsAddressUKPage.townOrCity, charLengthvalue);
            await pages.pafWhatIsThePersonsAddressUKPage.clearAndEnterTextInElement(pages.pafWhatIsThePersonsAddressUKPage.county, charLengthvalue);
            await pages.pafWhatIsThePersonsAddressUKPage.clearAndEnterTextInElement(pages.pafWhatIsThePersonsAddressUKPage.postcode, charLengthvalue);
            break;
        case "What is the institution's address (if known)?":
            await pages.pafWhatIsTheInstitutionsAddressIfKnownPage.clearAndEnterTextInElement(pages.pafWhatIsTheInstitutionsAddressIfKnownPage.addressLineOne, charLengthvalue);
            await pages.pafWhatIsTheInstitutionsAddressIfKnownPage.clearAndEnterTextInElement(pages.pafWhatIsTheInstitutionsAddressIfKnownPage.addressLineTwo, charLengthvalue);
            await pages.pafWhatIsTheInstitutionsAddressIfKnownPage.clearAndEnterTextInElement(pages.pafWhatIsTheInstitutionsAddressIfKnownPage.townOrCity, charLengthvalue);
            await pages.pafWhatIsTheInstitutionsAddressIfKnownPage.clearAndEnterTextInElement(pages.pafWhatIsTheInstitutionsAddressIfKnownPage.county, charLengthvalue);
            await pages.pafWhatIsTheInstitutionsAddressIfKnownPage.clearAndEnterTextInElement(pages.pafWhatIsTheInstitutionsAddressIfKnownPage.postcode, charLengthvalue);
            break;
        default:
            throw new Error(`Page doesn't match the option: ${pageName}`);
    }
});




When('I complete the {string} field by entering {string} non numeric characters in Mobile number, Telephone number and invaild Email address as {string}', async ({ pages }, pageName: string, charLengthvalue: string, email: string) => {
    var charLengthvalue = pages.basePage.generateRandomAlphabetString(parseInt(charLengthvalue));

    await pages.pafPersonContactDetailsPage.clearAndEnterTextInElement(pages.pafPersonContactDetailsPage.mobileNumber, charLengthvalue);
    await pages.pafPersonContactDetailsPage.clearAndEnterTextInElement(pages.pafPersonContactDetailsPage.telephoneNumber, charLengthvalue);
    await pages.pafPersonContactDetailsPage.clearAndEnterTextInElement(pages.pafPersonContactDetailsPage.email, email);
});

When('I complete the {string} field by entering {string} non numeric characters in Telephone number including and invaild Email address as {string} and invalid Website as {string}', async ({ pages }, pageName: string, charLengthvalue: string, email: string, website: string) => {
    var charLengthvalue = pages.basePage.generateRandomAlphabetString(parseInt(charLengthvalue));
    switch (pageName) {
        case "What is the institution's contact details (if known)?":
            await pages.pafWhatIsTheInstitutionsContactDetailsIfKnownPage.clearAndEnterTextInElement(pages.pafWhatIsTheInstitutionsContactDetailsIfKnownPage.telephone, charLengthvalue);
            await pages.pafWhatIsTheInstitutionsContactDetailsIfKnownPage.clearAndEnterTextInElement(pages.pafWhatIsTheInstitutionsContactDetailsIfKnownPage.email, email);
            await pages.pafWhatIsTheInstitutionsContactDetailsIfKnownPage.clearAndEnterTextInElement(pages.pafWhatIsTheInstitutionsContactDetailsIfKnownPage.website, website);
            break;
        case "Enter the company, business or education provider's contact details (if known)":
            await pages.pafEnterTheCompanyBusinessOrEducationProvidersContactDetailsIfKnownPage.clearAndEnterTextInElement(pages.pafEnterTheCompanyBusinessOrEducationProvidersContactDetailsIfKnownPage.companyPhone, charLengthvalue);
            await pages.pafEnterTheCompanyBusinessOrEducationProvidersContactDetailsIfKnownPage.clearAndEnterTextInElement(pages.pafEnterTheCompanyBusinessOrEducationProvidersContactDetailsIfKnownPage.companyEmail, email);
            await pages.pafEnterTheCompanyBusinessOrEducationProvidersContactDetailsIfKnownPage.clearAndEnterTextInElement(pages.pafEnterTheCompanyBusinessOrEducationProvidersContactDetailsIfKnownPage.companyWebsite, website);
            break;
        default:
            throw new Error(`Page doesn't match the option: ${pageName}`);
    }

});

When('I complete the {string} field by entering {string} characters in Who owns or manages the institution? field', async ({ pages }, pageName: string, charLengthvalue: string) => {
    var charLengthvalue = pages.basePage.generateRandomAlphabetString(parseInt(charLengthvalue));

    await pages.pafInstitutionOwnerPage.clearAndEnterTextInElement(pages.pafInstitutionOwnerPage.whoOwnsOrManages, charLengthvalue);
});


When('I complete the {string} fields by entering {string} characters in Make, Model, Colour and Registration number fields and {string} characters in Is there anything else that will help us to identify the vehicle? field', async ({ pages }, pageName: string, charLengthvalue1: string, charLengthvalue2: string) => {
    var charLengthvalue1 = pages.basePage.generateRandomAlphabetString(parseInt(charLengthvalue1));
    var charLengthvalue2 = pages.basePage.generateRandomAlphabetString(parseInt(charLengthvalue2));

    await pages.pafWhatAreTheVehiclesDetailsPage.clearAndEnterTextInElement(pages.pafWhatAreTheVehiclesDetailsPage.make, charLengthvalue1);
    await pages.pafWhatAreTheVehiclesDetailsPage.clearAndEnterTextInElement(pages.pafWhatAreTheVehiclesDetailsPage.model, charLengthvalue1);
    await pages.pafWhatAreTheVehiclesDetailsPage.clearAndEnterTextInElement(pages.pafWhatAreTheVehiclesDetailsPage.colour, charLengthvalue1);
    await pages.pafWhatAreTheVehiclesDetailsPage.clearAndEnterTextInElement(pages.pafWhatAreTheVehiclesDetailsPage.registrationNumber, charLengthvalue1);
    await pages.pafWhatAreTheVehiclesDetailsPage.clearAndEnterTextInElement(pages.pafWhatAreTheVehiclesDetailsPage.anythingElse, charLengthvalue2);
});

When('I complete the {string} field by entering {string} characters in text area field', async ({ pages }, pageName: string, charLengthvalue: string) => {
    var charLengthvalue = pages.basePage.generateRandomAlphabetString(parseInt(charLengthvalue));
    switch (pageName) {
        case "Please tell us anything else about the company, business or education provider that you think we should know":
            await pages.pafPleaseTellUsAnythingElseAboutTheCompanyBusinessOrEducationProviderThatYouThinkWeShouldKnowPage.clearAndEnterTextInElement(pages.pafPleaseTellUsAnythingElseAboutTheCompanyBusinessOrEducationProviderThatYouThinkWeShouldKnowPage.companyOtherInfo, charLengthvalue);
            break;
        case "Other information":
            await pages.pafOtherInformationPage.clearAndEnterTextInElement(pages.pafOtherInformationPage.otherInformationTextArea, charLengthvalue);
            break;
        default:
            throw new Error(`Page doesn't match the option: ${pageName}`);
    }
});

When('I complete the {string} fields by entering {string} characters in First name and Family name in field', async ({ pages }, pageName: string, charLengthvalue: string) => {
    var charLengthvalue = pages.basePage.generateRandomAlphabetString(parseInt(charLengthvalue));
    await pages.pafPleaseProvideYourDetailsPage.clearAndEnterTextInElement(pages.pafPleaseProvideYourDetailsPage.firstName, charLengthvalue);
    await pages.pafPleaseProvideYourDetailsPage.clearAndEnterTextInElement(pages.pafPleaseProvideYourDetailsPage.familyName, charLengthvalue);
});

When('I complete the {string} field by selecting {string} option and entering {string} non numeric characters in Contact number field', async ({ pages }, pageName: string, option: string, charLengthvalue: string) => {
    var charLengthvalue = pages.basePage.generateRandomAlphabetString(parseInt(charLengthvalue));
    await pages.pafAreYouOver18Page.selectRadioOrCheckOptionWithText(option);
    await pages.pafAreYouOver18Page.clearAndEnterTextInElement(pages.pafAreYouOver18Page.contactNumber, charLengthvalue);
});