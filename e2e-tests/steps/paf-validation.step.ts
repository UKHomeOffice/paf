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
    await pages.pafCrimeTransportVehicleDetailsPage.clearAndEnterTextInElement(pages.pafCrimeTransportVehicleDetailsPage.vehicleMake, charLengthvalue);
    await pages.pafCrimeTransportVehicleDetailsPage.clearAndEnterTextInElement(pages.pafCrimeTransportVehicleDetailsPage.vehicleModel, charLengthvalue);
    await pages.pafCrimeTransportVehicleDetailsPage.clearAndEnterTextInElement(pages.pafCrimeTransportVehicleDetailsPage.vehicleColour, charLengthvalue);
    await pages.pafCrimeTransportVehicleDetailsPage.clearAndEnterTextInElement(pages.pafCrimeTransportVehicleDetailsPage.vehicleRegistration, charLengthvalue);
});


When('I complete the {string} fields by entering {string} characters in Make, Model, Colour and Registration number fields and leave Country field empty', async ({ pages }, pageName: string, charLength: string) => {
    var charLengthvalue = pages.basePage.generateRandomAlphabetString(parseInt(charLength));
    await pages.pafCrimeTransportBoatDetailsPage.clearAndEnterTextInElement(pages.pafCrimeTransportBoatDetailsPage.name, charLengthvalue);
    await pages.pafCrimeTransportBoatDetailsPage.clearAndEnterTextInElement(pages.pafCrimeTransportBoatDetailsPage.countryOfDeparture, '');
    await pages.pafCrimeTransportBoatDetailsPage.clearAndEnterTextInElement(pages.pafCrimeTransportBoatDetailsPage.portOfDeparture, charLengthvalue);
    await pages.pafCrimeTransportBoatDetailsPage.clearAndEnterTextInElement(pages.pafCrimeTransportBoatDetailsPage.portOfArrival, charLengthvalue);
    await pages.pafCrimeTransportBoatDetailsPage.clearAndEnterTextInElement(pages.pafCrimeTransportBoatDetailsPage.timeOfDeparture, charLengthvalue);
    await pages.pafCrimeTransportBoatDetailsPage.clearAndEnterTextInElement(pages.pafCrimeTransportBoatDetailsPage.timeOfArrival, charLengthvalue);
});

When('I complete the {string} fields by entering {string} characters in Departure station, Arrival station, Time of departure and Time of arrival fields and leave Country of departure field empty', async ({ pages }, pageName: string, charLength: string) => {
    var charLengthvalue = pages.basePage.generateRandomAlphabetString(parseInt(charLength));
    await pages.pafCrimeTransportTrainDetailsPage.clearAndEnterTextInElement(pages.pafCrimeTransportTrainDetailsPage.trainCountryDeparture, '');
    await pages.pafCrimeTransportTrainDetailsPage.clearAndEnterTextInElement(pages.pafCrimeTransportTrainDetailsPage.stationDeparture, charLengthvalue);
    await pages.pafCrimeTransportTrainDetailsPage.clearAndEnterTextInElement(pages.pafCrimeTransportTrainDetailsPage.stationArrival, charLengthvalue);
    await pages.pafCrimeTransportTrainDetailsPage.clearAndEnterTextInElement(pages.pafCrimeTransportTrainDetailsPage.stationDepartureTime, charLengthvalue);
    await pages.pafCrimeTransportTrainDetailsPage.clearAndEnterTextInElement(pages.pafCrimeTransportTrainDetailsPage.stationArrivalTime, charLengthvalue);
});

When('I complete the {string} fields by entering {string} characters in Airline company, Flight number, Airport of departure, Airport of arrival, Time of departure and Time of arrival fields and leave Country of departure field empty', async ({ pages }, pageName: string, charLength: string) => {
    var charLengthvalue = pages.basePage.generateRandomAlphabetString(parseInt(charLength));
    await pages.pafCrimeTransportAeroplaneDetailsPage.clearAndEnterTextInElement(pages.pafCrimeTransportAeroplaneDetailsPage.airlineCompany, charLengthvalue);
    await pages.pafCrimeTransportAeroplaneDetailsPage.clearAndEnterTextInElement(pages.pafCrimeTransportAeroplaneDetailsPage.airlineFlightNumber, charLengthvalue);
    await pages.pafCrimeTransportAeroplaneDetailsPage.clearAndEnterTextInElement(pages.pafCrimeTransportAeroplaneDetailsPage.airlineCountryDeparture, '');
    await pages.pafCrimeTransportAeroplaneDetailsPage.clearAndEnterTextInElement(pages.pafCrimeTransportAeroplaneDetailsPage.airportDeparture, charLengthvalue);
    await pages.pafCrimeTransportAeroplaneDetailsPage.clearAndEnterTextInElement(pages.pafCrimeTransportAeroplaneDetailsPage.airportArrival, charLengthvalue);
    await pages.pafCrimeTransportAeroplaneDetailsPage.clearAndEnterTextInElement(pages.pafCrimeTransportAeroplaneDetailsPage.airportDepartureTime, charLengthvalue);
    await pages.pafCrimeTransportAeroplaneDetailsPage.clearAndEnterTextInElement(pages.pafCrimeTransportAeroplaneDetailsPage.airportArrivalTime, charLengthvalue);
});

When('I complete the {string} field by selecting {string} option and enter {string} characters in text area field', async ({ pages }, pageName: string, option: string, charLength: string) => {
    var charLengthvalue = pages.basePage.generateRandomAlphabetString(parseInt(charLength));

    await pages.pafCrimeDeliveryPage.selectRadioOrCheckOptionWithText(option);
    switch (pageName) {
        case 'Tell us which of the following the crime involves:':
            if (option === 'Freight or cargo') {
                await pages.pafCrimeDeliveryPage.clearAndEnterTextInElement(pages.pafCrimeDeliveryPage.freightTextArea, charLengthvalue);
                break;
            } else if (option === 'Express mail/courier') {
                await pages.pafCrimeDeliveryPage.clearAndEnterTextInElement(pages.pafCrimeDeliveryPage.expressMailCourierTextArea, charLengthvalue);
                break;
            } else if (option === 'Post') {
                await pages.pafCrimeDeliveryPage.clearAndEnterTextInElement(pages.pafCrimeDeliveryPage.postTextArea, charLengthvalue);
                break;
            } else {
                throw new Error(`Unhandled option: ${option}`);
            }
        case 'Do you want to tell us about another company, business or education provider that is involved in the same crime?':
            await pages.pafOrganisationCompanyAnotherCompanyPage.clearAndEnterTextInElement(pages.pafOrganisationCompanyAnotherCompanyPage.anotherTextArea, charLengthvalue);
            break;
        default:
            throw new Error(`Unhandled page: ${pageName}`);
    }
});

When('I complete the {string} field by selecting {string} option and entering {string} characters in all text area field and leave Country of departure field empty', async ({ pages }, pageName: string, option: string, charLength: string) => {
    var charLengthvalue = pages.basePage.generateRandomAlphabetString(parseInt(charLength));

    switch (pageName) {
        case 'Do you know where the crime takes place, took place or will take place?':
            await pages.pafCrimeLocationPage.selectRadioOrCheckOptionWithText(option);
            await pages.pafCrimeLocationPage.clearAndEnterTextInElement(pages.pafCrimeLocationPage.crimeLocationCountry, '');
            await pages.pafCrimeLocationPage.clearAndEnterTextInElement(pages.pafCrimeLocationPage.crimeLocationAddressLine1, charLengthvalue);
            await pages.pafCrimeLocationPage.clearAndEnterTextInElement(pages.pafCrimeLocationPage.crimeLocationAddressLine2, charLengthvalue);
            await pages.pafCrimeLocationPage.clearAndEnterTextInElement(pages.pafCrimeLocationPage.crimeLocationAddressTown, charLengthvalue);
            await pages.pafCrimeLocationPage.clearAndEnterTextInElement(pages.pafCrimeLocationPage.crimeLocationAddressCounty, charLengthvalue);
            await pages.pafCrimeLocationPage.clearAndEnterTextInElement(pages.pafCrimeLocationPage.crimeLocationAddressPostcode, charLengthvalue);
            await pages.pafCrimeLocationPage.clearAndEnterTextInElement(pages.pafCrimeLocationPage.crimeLocationAddressPostcode, charLengthvalue);
            await pages.pafCrimeLocationPage.clearAndEnterTextInElement(pages.pafCrimeLocationPage.crimeLocationPhone, charLengthvalue);
            break;
        case 'Do you want to tell us about another location where the crime is taking place?':
            await pages.pafCrimeAnotherLocationPage.selectRadioOrCheckOptionWithText(option);
            await pages.pafCrimeAnotherLocationPage.clearAndEnterTextInElement(pages.pafCrimeAnotherLocationPage.crimeAnotherLocationCountry, '');
            await pages.pafCrimeAnotherLocationPage.clearAndEnterTextInElement(pages.pafCrimeAnotherLocationPage.crimeAnotherLocationAddressLine1, charLengthvalue);
            await pages.pafCrimeAnotherLocationPage.clearAndEnterTextInElement(pages.pafCrimeAnotherLocationPage.crimeAnotherLocationAddressLine2, charLengthvalue);
            await pages.pafCrimeAnotherLocationPage.clearAndEnterTextInElement(pages.pafCrimeAnotherLocationPage.crimeAnotherLocationAddressTown, charLengthvalue);
            await pages.pafCrimeAnotherLocationPage.clearAndEnterTextInElement(pages.pafCrimeAnotherLocationPage.crimeAnotherLocationAddressCounty, charLengthvalue);
            await pages.pafCrimeAnotherLocationPage.clearAndEnterTextInElement(pages.pafCrimeAnotherLocationPage.crimeAnotherLocationAddressPostcode, charLengthvalue);
            await pages.pafCrimeAnotherLocationPage.clearAndEnterTextInElement(pages.pafCrimeAnotherLocationPage.crimeAnotherLocationAddressPostcode, charLengthvalue);
            await pages.pafCrimeAnotherLocationPage.clearAndEnterTextInElement(pages.pafCrimeAnotherLocationPage.crimeAnotherLocationPhone, charLengthvalue);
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
            await pages.pafAboutYouDobPage.enterDateOrDob(value);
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
            await pages.pafPersonAddressUkPage.clearAndEnterTextInElement(pages.pafPersonAddressUkPage.addressLineOne, charLengthvalue);
            await pages.pafPersonAddressUkPage.clearAndEnterTextInElement(pages.pafPersonAddressUkPage.addressLineTwo, charLengthvalue);
            await pages.pafPersonAddressUkPage.clearAndEnterTextInElement(pages.pafPersonAddressUkPage.townOrCity, charLengthvalue);
            await pages.pafPersonAddressUkPage.clearAndEnterTextInElement(pages.pafPersonAddressUkPage.county, charLengthvalue);
            await pages.pafPersonAddressUkPage.clearAndEnterTextInElement(pages.pafPersonAddressUkPage.postcode, charLengthvalue);
            break;
        case "What is the institution's address (if known)?":
            await pages.pafPersonStudyAddressPage.clearAndEnterTextInElement(pages.pafPersonStudyAddressPage.addressLineOne, charLengthvalue);
            await pages.pafPersonStudyAddressPage.clearAndEnterTextInElement(pages.pafPersonStudyAddressPage.addressLineTwo, charLengthvalue);
            await pages.pafPersonStudyAddressPage.clearAndEnterTextInElement(pages.pafPersonStudyAddressPage.townOrCity, charLengthvalue);
            await pages.pafPersonStudyAddressPage.clearAndEnterTextInElement(pages.pafPersonStudyAddressPage.county, charLengthvalue);
            await pages.pafPersonStudyAddressPage.clearAndEnterTextInElement(pages.pafPersonStudyAddressPage.postcode, charLengthvalue);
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
            await pages.pafPersonStudyContactPage.clearAndEnterTextInElement(pages.pafPersonStudyContactPage.telephone, charLengthvalue);
            await pages.pafPersonStudyContactPage.clearAndEnterTextInElement(pages.pafPersonStudyContactPage.email, email);
            await pages.pafPersonStudyContactPage.clearAndEnterTextInElement(pages.pafPersonStudyContactPage.website, website);
            break;
        case "Enter the company, business or education provider's contact details (if known)":
            await pages.pafOrganisationCompanyContactPage.clearAndEnterTextInElement(pages.pafOrganisationCompanyContactPage.companyPhone, charLengthvalue);
            await pages.pafOrganisationCompanyContactPage.clearAndEnterTextInElement(pages.pafOrganisationCompanyContactPage.companyEmail, email);
            await pages.pafOrganisationCompanyContactPage.clearAndEnterTextInElement(pages.pafOrganisationCompanyContactPage.companyWebsite, website);
            break;
        default:
            throw new Error(`Page doesn't match the option: ${pageName}`);
    }

});

When('I complete the {string} field by entering {string} characters in Who owns or manages the institution? field', async ({ pages }, pageName: string, charLengthvalue: string) => {
    var charLengthvalue = pages.basePage.generateRandomAlphabetString(parseInt(charLengthvalue));

    await pages.pafPersonStudyInstitutionOwnerPage.clearAndEnterTextInElement(pages.pafPersonStudyInstitutionOwnerPage.whoOwnsOrManages, charLengthvalue);
});


When('I complete the {string} fields by entering {string} characters in Make, Model, Colour and Registration number fields and {string} characters in Is there anything else that will help us to identify the vehicle? field', async ({ pages }, pageName: string, charLengthvalue1: string, charLengthvalue2: string) => {
    var charLengthvalue1 = pages.basePage.generateRandomAlphabetString(parseInt(charLengthvalue1));
    var charLengthvalue2 = pages.basePage.generateRandomAlphabetString(parseInt(charLengthvalue2));

    await pages.pafPersonTransportVehicleDetailsPage.clearAndEnterTextInElement(pages.pafPersonTransportVehicleDetailsPage.make, charLengthvalue1);
    await pages.pafPersonTransportVehicleDetailsPage.clearAndEnterTextInElement(pages.pafPersonTransportVehicleDetailsPage.model, charLengthvalue1);
    await pages.pafPersonTransportVehicleDetailsPage.clearAndEnterTextInElement(pages.pafPersonTransportVehicleDetailsPage.colour, charLengthvalue1);
    await pages.pafPersonTransportVehicleDetailsPage.clearAndEnterTextInElement(pages.pafPersonTransportVehicleDetailsPage.registrationNumber, charLengthvalue1);
    await pages.pafPersonTransportVehicleDetailsPage.clearAndEnterTextInElement(pages.pafPersonTransportVehicleDetailsPage.anythingElse, charLengthvalue2);
});

When('I complete the {string} field by entering {string} characters in text area field', async ({ pages }, pageName: string, charLengthvalue: string) => {
    var charLengthvalue = pages.basePage.generateRandomAlphabetString(parseInt(charLengthvalue));
    switch (pageName) {
        case "Please tell us anything else about the company, business or education provider that you think we should know":
            await pages.pafOrganisationCompanyOtherInfoPage.clearAndEnterTextInElement(pages.pafOrganisationCompanyOtherInfoPage.companyOtherInfo, charLengthvalue);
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
    await pages.pafAboutYouDetailsPage.clearAndEnterTextInElement(pages.pafAboutYouDetailsPage.firstName, charLengthvalue);
    await pages.pafAboutYouDetailsPage.clearAndEnterTextInElement(pages.pafAboutYouDetailsPage.familyName, charLengthvalue);
});

When('I complete the {string} field by selecting {string} option and entering {string} non numeric characters in Contact number field', async ({ pages }, pageName: string, option: string, charLengthvalue: string) => {
    var charLengthvalue = pages.basePage.generateRandomAlphabetString(parseInt(charLengthvalue));
    await pages.pafAboutYouAreYouOver18Page.selectRadioOrCheckOptionWithText(option);
    await pages.pafAboutYouAreYouOver18Page.clearAndEnterTextInElement(pages.pafAboutYouAreYouOver18Page.contactNumber, charLengthvalue);
});