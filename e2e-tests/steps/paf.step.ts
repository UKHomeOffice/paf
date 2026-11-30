import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { Pages, test } from '../fixture/fixtures';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

export const { Given, Then, When } = createBdd(test);

Given('I visit the Public Allegations Form page', async ({ pages }) => {
    await pages.pafReportAnImmigrationOrCustomsCrimePublicAllegationsFormPage.openPaf();
});

When('I select continue', async ({ pages, page }) => {
    await pages.basePage.clickContinueButton();
});

/// ********************************************************    Start of Accessibility ********************************************************


Then('the {string} page should have no accessibility violations', async ({ pages }, arg: string) => {
    await pages.basePage.assertAccessibility();
});


When('I choose to complete {string} page', async ({ pages, page }, pageName: string) => {
    const addPersonPath = page.url().includes('/add-person');
    switch (pageName) {
        case 'Report an immigration or customs crime':
            await pages.pafReportAnImmigrationOrCustomsCrimePublicAllegationsFormPage.start();
            break;
        case 'What is the crime you are reporting?':
            await pages.pafWhatIsTheCrimeYouAreReportingPage.answerCrimeType('Immigration all');
            break;
        case 'Are there children involved? (A child is anyone under 18 years of age)':
            await pages.pafAreThereChildrenInvolvedAChildIsAnyoneUnder18YearsOfAgePage.answerChildrenInvolved(c.YES);
            break;
        case 'When is the crime happening?':
            await pages.pafWhenIsTheCrimeHappeningPage.answerWhenCrimeHappens('Already happened', c.TEXT_VALUE);
            break;
        case 'Does the crime involve any vehicles, transport or travel?':
            await pages.pafDoesTheCrimeInvolveAnyVehiclesTransportOrTravelPage.answerTransportInvolvement('All');
            break;
        case 'What is the vehicle type?':
            if (page.url().includes('/crime-transport-vehicle-type')) {
                await pages.pafCrimeTransportVehicleTypePage.answerVehicleType('Coach');
            } else {
                await pages.pafPersonTransportVehicleTypePage.answerPersonVehicleType('Motorbike');
            }
            break;
        case 'What are the vehicle details?':
            await pages.pafWhatAreTheVehicleDetailsPage.answerVehicleDetails(c.TEXT_VALUE);
            break;
        case 'What is the boat type?':
            await pages.pafWhatIsTheBoatTypePage.answerBoatType('Containership');
            break;
        case 'What are the boat details?':
            await pages.pafWhatAreTheBoatDetailsPage.answerBoatDetails(c.TEXT_VALUE, c.COUNTRY, c.DEPARTURE_TIME, c.ARRIVAL_TIME);
            break;
        case 'What are the train details?':
            await pages.pafWhatAreTheTrainDetailsPage.answerTrainDetails(c.TRAIN_COMPANY, c.COUNTRY, c.TEXT_VALUE, c.DEPARTURE_TIME, c.ARRIVAL_TIME);
            break;
        case 'What are the aeroplane details?':
            await pages.pafWhatAreTheAeroplaneDetailsPage.answerAeroplaneDetails(c.AIRLINE, c.FLIGHT_NUMBER, c.COUNTRY, c.TEXT_VALUE, c.DEPARTURE_TIME, c.ARRIVAL_TIME);
            break;
        case 'Tell us which of the following the crime involves:':
            await pages.pafTellUsWhichOfTheFollowingTheCrimeInvolvesPage.answerDeliveryInvolvement('Freight or cargo');
            break;
        case 'Do you know where the crime takes place, took place or will take place?':
            await pages.pafDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage.answerCrimeLocation(c.YES, c.COUNTRY_UK, c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE, c.TELEPHONE);
            break;
        case 'Do you want to tell us about another location where the crime is taking place?':
            await pages.pafDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage.answerAnotherCrimeLocation(c.YES, c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE, c.TELEPHONE, c.COUNTRY_UK);
            break;
        case 'The Person':
            await pages.pafThePersonPage.answerReportIndividual(c.YES);
            break;
        case "What is the person's name?":
            if (addPersonPath) {
                await pages.pafAdditionalPersonNamePage.answerAdditionalPersonName(c.FIRST_NAME, c.LAST_NAME, c.NICKNAME);
            } else {
                await pages.pafPersonNamePage.answerPersonName(c.FIRST_NAME, c.LAST_NAME, c.NICKNAME);
            }
            break;
        case "What is the person's date of birth?":
            if (addPersonPath) {
                await pages.pafAdditionalPersonDobPage.answerAdditionalPersonDateOfBirth(c.DOB);
            } else {
                await pages.pafPersonDobPage.answerPersonDateOfBirth(c.DOB);
            }
            break;
        case "What is the person's approximate age?":
            if (addPersonPath) {
                await pages.pafAdditionalPersonAgePage.answerAdditionalPersonAge('45-54');
            } else {
                await pages.pafPersonAgePage.answerPersonAge('35-44');
            }
            break;
        case "What is the person's nationality?":
            if (addPersonPath) {
                await pages.pafAdditionalPersonNationalityPage.answerAdditionalPersonNationality(c.NATIONALITY);
            } else {
                await pages.pafPersonNationalityPage.answerPersonNationality(c.NATIONALITY);
            }
            break;
        case "What is the person's place of birth?":
            await pages.pafWhatIsThePersonsPlaceOfBirthPage.answerPersonPlaceOfBirth(c.COUNTRY);
            break;
        case "What is the person's gender?":
            if (addPersonPath) {
                await pages.pafAdditionalPersonGenderPage.answerAdditionalPersonGender('Female');
            } else {
                await pages.pafPersonGenderPage.answerPersonGender('Female');
            }
            break;
        case "What are the person's forms of identification?":
            if (addPersonPath) {
                await pages.pafAdditionalPersonIdPage.answerAdditionalPersonIdentification(c.TEXT_VALUE);
            } else {
                await pages.pafPersonIdPage.answerPersonIdentification(c.TEXT_VALUE);
            }
            break;
        case 'Where is the person now?':
            await pages.pafWhereIsThePersonNowPage.answerPersonCurrentLocation('In the UK');
            break;
        case "What is the person's address (UK)?":
            await pages.pafWhatIsThePersonsAddressUKPage.answerPersonAddressUk(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE);
            break;
        case 'What type of address is it?':
            await pages.pafPersonWhatTypeOfAddressIsItPage.answerPersonAddressType('Home address');
            break;
        case "What is the person's contact details (if known)":
            await pages.pafPersonContactDetailsPage.answerPersonContactDetails(c.TELEPHONE, c.SAS_HOF_EMAIL);
            break;
        case 'Do you know if the person has a job?':
            await pages.pafDoYouKnowIfThePersonHasAJobPage.answerJobStatus(c.YES);
            break;
        case 'What type of job or occupation does the person have?':
            await pages.pafWhatTypeOfJobOrOccupationDoesThePersonHavePage.answerOccupationType(c.OCCUPATION);
            break;
        case 'What hours of the day does the person work?':
            await pages.pafWhatHoursOfTheDayDoesThePersonWorkPage.answerWorkHours(c.TEXT_VALUE);
            break;
        case 'What days does the person work?':
            await pages.pafWhatDaysDoesThePersonWorkPage.answerWorkDays(c.TEXT_VALUE);
            break;
        case 'Do you know where the person works?':
            await pages.pafDoYouKnowWhereThePersonWorksPage.answerWorkLocationKnown(c.YES);
            break;
        case 'What is the name of the company the person works at?':
            await pages.pafWhatIsTheNameOfTheCompanyThePersonWorksAtPage.answerEmployerCompanyName(c.TEXT_VALUE);
            break;
        case "What is the company's contact details (if known)?":
            await pages.pafWhatIsTheCompanysContactDetailsIfKnownPage.answerEmployerCompanyContactDetails(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE, c.TELEPHONE);
            break;
        case 'Company Owner':
            await pages.pafPersonOccupationCompanyOwnerPage.answerCompanyOwnerKnowledge(c.YES);
            break;
        case 'Does the person study?':
            await pages.pafDoesThePersonStudyPage.answerStudyStatus(c.YES);
            break;
        case 'Do you know the course or the subject of study?':
            await pages.pafDoYouKnowTheCourseOrTheSubjectOfStudyPage.answerStudySubject(c.TEXT_VALUE);
            break;
        case 'Does the person study in the UK?':
            await pages.pafDoesThePersonStudyInTheUKPage.answerStudyInUk(c.YES);
            break;
        case 'What hours of the day does the person study?':
            await pages.pafWhatHoursOfTheDayDoesThePersonStudyPage.answerStudyHours(c.TEXT_VALUE);
            break;
        case 'What days does the person study?':
            await pages.pafWhatDaysDoesThePersonStudyPage.answerStudyDays(c.TEXT_VALUE);
            break;
        case 'Do you know where in the UK the person studies?':
            await pages.pafDoYouKnowWhereInTheUKThePersonStudiesPage.answerStudyLocationKnown(c.YES);
            break;
        case 'What is the name of college or university?':
            await pages.pafWhatIsTheNameOfCollegeOrUniversityPage.answerInstitutionName(c.TEXT_VALUE);
            break;
        case "What is the institution's address (if known)?":
            await pages.pafWhatIsTheInstitutionsAddressIfKnownPage.answerInstitutionAddress(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE,);
            break;
        case "What is the institution's contact details (if known)?":
            await pages.pafWhatIsTheInstitutionsContactDetailsIfKnownPage.answerInstitutionContactDetails(c.TELEPHONE, c.SAS_HOF_EMAIL, c.URL);
            break;
        case 'Institution Owner':
            await pages.pafInstitutionOwnerPage.answerInstitutionOwnerKnowledge(c.YES, c.TEXT_VALUE);
            break;
        case 'Does the person own a car or other vehicle?':
            await pages.pafDoesThePersonOwnACarOrOtherVehiclePage.answerPersonOwnsVehicle(c.YES);
            break;
        case "What are the vehicle's details?":
            await pages.pafWhatAreTheVehiclesDetailsPage.answerPersonVehicleDetails(c.TEXT_VALUE);
            break;
        case 'Please tell us anything else about the person you are reporting that you think we should know':
            await pages.pafPleaseTellUsAnythingElseAboutThePersonYouAreReportingThatYouThinkWeShouldKnowPage.answerAdditionalPersonInformation(c.TEXT_VALUE);
            break;
        case 'Do you want to tell us about another person who is involved in the same crime?':
            await pages.pafDoYouWantToTellUsAboutAnotherPersonWhoIsInvolvedInTheSameCrimePage.answerAnotherPersonInvolved(c.YES);
            break;
        case 'The Organisation':
            await pages.pafTheOrganisationPage.answerReportOrganisation(c.YES);
            break;
        case 'What is the company, business or education provider (if known)?':
            await pages.pafWhatIsTheCompanyBusinessOrEducationProviderIfKnownPage.answerOrganisationName(c.COMPANY_NAME);
            break;
        case 'What is the address of the company, business or education provider (if known)?':
            await pages.pafWhatIsTheAddressOfTheCompanyBusinessOrEducationProviderIfKnownPage.answerOrganisationAddress(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE);
            break;
        case "Enter the company, business or education provider's contact details (if known)":
            await pages.pafEnterTheCompanyBusinessOrEducationProvidersContactDetailsIfKnownPage.answerOrganisationContactDetails(c.TELEPHONE, c.SAS_HOF_EMAIL, c.WEBSITE);
            break;
        case 'What is the type of company, business or education provider?':
            await pages.pafWhatIsTheTypeOfCompanyBusinessOrEducationProviderPage.answerOrganisationType(c.ORGANISATION_TYPE);
            break;
        case 'Company owner':
            await pages.pafOrganisationCompanyOwnerPage.answerOrganisationOwnerKnowledge(c.YES);
            break;
        case 'Please tell us anything else about the company, business or education provider that you think we should know':
            await pages.pafPleaseTellUsAnythingElseAboutTheCompanyBusinessOrEducationProviderThatYouThinkWeShouldKnowPage.answerAdditionalOrganisationInformation(c.TEXT_VALUE);
            break;
        case 'Do you want to tell us about another company, business or education provider that is involved in the same crime?':
            await pages.pafDoYouWantToTellUsAboutAnotherCompanyBusinessOrEducationProviderThatIsInvolvedInTheSameCrimePage.answerAnotherOrganisationInvolved(c.YES, c.TEXT_VALUE);
            break;
        case 'Other information':
            await pages.pafOtherInformationPage.answerOtherInformation(c.TEXT_VALUE);
            break;
        case 'Do you want to report another crime by the same person or business?':
            await pages.pafDoYouWantToReportAnotherCrimeByTheSamePersonOrBusinessPage.answerAnotherCrime(c.YES, c.TEXT_VALUE);
            break;
        case 'Please attach any documents which may help us investigate this crime':
            await pages.pafPleaseAttachAnyDocumentsWhichMayHelpUsInvestigateThisCrimePage.answerAttachments('3');
            break;
        case 'About You':
            await pages.pafAboutYouPage.answerHowDidYouFindOutAboutTheCrime(c.TEXT_VALUE);
            break;
        case 'Does anyone else know about the crime?':
            await pages.pafDoesAnyoneElseKnowAboutTheCrimePage.answerDoesAnyoneElseKnow(c.TEXT_VALUE);
            break;
        case 'Have you reported the crime before?':
            await pages.pafHaveYouReportedTheCrimeBeforePage.answerHaveYouReportedBefore(c.TEXT_VALUE);
            break;
        case 'How do you know this person/ these people?':
            await pages.pafHowDoYouKnowThisPersonThesePeoplePage.answerHowDoYouKnowThePerson(c.TEXT_VALUE);
            break;
        case 'Can we act on this information without putting you or others at risk?':
            await pages.pafCanWeActOnThisInformationWithoutPuttingYouOrOthersAtRiskPage.answerCanActWithoutRisk(c.YES);
            break;
        case 'Please provide your details.':
            await pages.pafPleaseProvideYourDetailsPage.answerAboutYouDetails(c.FIRST_NAME, c.LAST_NAME);
            break;
        case 'What is your date of birth?':
            await pages.pafWhatIsYourDateOfBirthPage.answerAboutYouDateOfBirth(c.DOB);
            break;
        case 'What is your nationality?':
            await pages.pafWhatIsYourNationalityPage.answerAboutYouNationality(c.NATIONALITY);
            break;
        case 'What is your gender?':
            await pages.pafWhatIsYourGenderPage.answerAboutYouGender('Male');
            break;
        case 'Can we contact you if required, to discuss the information you have provided?':
            await pages.pafCanWeContactYouIfRequiredToDiscussTheInformationYouHaveProvidedPage.answerAboutYouContactDetails(c.YES);
            break;
        case 'Are you over 18?':
            await pages.pafAreYouOver18Page.answerAboutYouOver18(c.YES, c.TELEPHONE, c.TEXT_VALUE);
            break;
        default:
            throw new Error(`Unknown PAF scenario description: ${pageName}`);
    }
});


/// ******************************************************** End ********************************************************


When('I fill out my answers for the Public Allegations Form journey pertaining to {string}', async ({ pages }, testScenarios: string) => {
    await pages.pafReportAnImmigrationOrCustomsCrimePublicAllegationsFormPage.start();
    switch (testScenarios) {
        case 'Immigration crime - Select all checkboxes (with person details and organisation)':
            await pages.pafWhatIsTheCrimeYouAreReportingPage.answerCrimeType('Immigration all');
            await pages.pafAreThereChildrenInvolvedAChildIsAnyoneUnder18YearsOfAgePage.answerChildrenInvolved(c.YES);
            await pages.pafWhenIsTheCrimeHappeningPage.answerWhenCrimeHappens('Already happened', c.TEXT_VALUE);
            await pages.pafDoesTheCrimeInvolveAnyVehiclesTransportOrTravelPage.answerTransportInvolvement('All');
            await pages.pafCrimeTransportVehicleTypePage.answerVehicleType('Coach');
            await pages.pafWhatAreTheVehicleDetailsPage.answerVehicleDetails(c.TEXT_VALUE);
            await pages.pafWhatIsTheBoatTypePage.answerBoatType('Containership');
            await pages.pafWhatAreTheBoatDetailsPage.answerBoatDetails(c.TEXT_VALUE, c.COUNTRY, c.DEPARTURE_TIME, c.ARRIVAL_TIME);
            await pages.pafWhatAreTheTrainDetailsPage.answerTrainDetails(c.TRAIN_COMPANY, c.COUNTRY, c.TEXT_VALUE, c.DEPARTURE_TIME, c.ARRIVAL_TIME);
            await pages.pafWhatAreTheAeroplaneDetailsPage.answerAeroplaneDetails(c.AIRLINE, c.FLIGHT_NUMBER, c.COUNTRY, c.TEXT_VALUE, c.DEPARTURE_TIME, c.ARRIVAL_TIME);
            await pages.pafTellUsWhichOfTheFollowingTheCrimeInvolvesPage.answerDeliveryInvolvement('Freight or cargo');
            await pages.pafDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage.answerCrimeLocation(c.YES, c.COUNTRY_UK, c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE, c.TELEPHONE);
            await pages.pafDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage.answerAnotherCrimeLocation(c.YES, c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE, c.TELEPHONE, c.COUNTRY_UK);
            await pages.pafThePersonPage.answerReportIndividual(c.YES);
            await pages.pafPersonNamePage.answerPersonName(c.FIRST_NAME, c.LAST_NAME, c.NICKNAME);
            await pages.pafPersonDobPage.answerPersonDateOfBirth(c.DOB);
            await pages.pafPersonAgePage.answerPersonAge('35-44');
            await pages.pafPersonNationalityPage.answerPersonNationality(c.NATIONALITY);
            await pages.pafWhatIsThePersonsPlaceOfBirthPage.answerPersonPlaceOfBirth(c.COUNTRY);
            await pages.pafPersonGenderPage.answerPersonGender('Female');
            await pages.pafPersonIdPage.answerPersonIdentification(c.TEXT_VALUE);
            await pages.pafWhereIsThePersonNowPage.answerPersonCurrentLocation('In the UK');
            await pages.pafWhatIsThePersonsAddressUKPage.answerPersonAddressUk(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE);
            await pages.pafPersonWhatTypeOfAddressIsItPage.answerPersonAddressType('Home address');
            await pages.pafPersonContactDetailsPage.answerPersonContactDetails(c.TELEPHONE, c.SAS_HOF_EMAIL);
            await pages.pafDoYouKnowIfThePersonHasAJobPage.answerJobStatus(c.YES);
            await pages.pafWhatTypeOfJobOrOccupationDoesThePersonHavePage.answerOccupationType(c.OCCUPATION);
            await pages.pafWhatHoursOfTheDayDoesThePersonWorkPage.answerWorkHours(c.TEXT_VALUE);
            await pages.pafWhatDaysDoesThePersonWorkPage.answerWorkDays(c.TEXT_VALUE);
            await pages.pafDoYouKnowWhereThePersonWorksPage.answerWorkLocationKnown(c.YES);
            await pages.pafWhatIsTheNameOfTheCompanyThePersonWorksAtPage.answerEmployerCompanyName(c.TEXT_VALUE);
            await pages.pafWhatIsTheCompanysContactDetailsIfKnownPage.answerEmployerCompanyContactDetails(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE, c.TELEPHONE);
            await pages.pafPersonOccupationCompanyOwnerPage.answerCompanyOwnerKnowledge(c.YES);
            await pages.pafDoesThePersonStudyPage.answerStudyStatus(c.YES);
            await pages.pafDoYouKnowTheCourseOrTheSubjectOfStudyPage.answerStudySubject(c.TEXT_VALUE);
            await pages.pafDoesThePersonStudyInTheUKPage.answerStudyInUk(c.YES);
            await pages.pafWhatHoursOfTheDayDoesThePersonStudyPage.answerStudyHours(c.TEXT_VALUE);
            await pages.pafWhatDaysDoesThePersonStudyPage.answerStudyDays(c.TEXT_VALUE);
            await pages.pafDoYouKnowWhereInTheUKThePersonStudiesPage.answerStudyLocationKnown(c.YES);
            await pages.pafWhatIsTheNameOfCollegeOrUniversityPage.answerInstitutionName(c.TEXT_VALUE);
            await pages.pafWhatIsTheInstitutionsAddressIfKnownPage.answerInstitutionAddress(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE);
            await pages.pafWhatIsTheInstitutionsContactDetailsIfKnownPage.answerInstitutionContactDetails(c.TELEPHONE, c.SAS_HOF_EMAIL, c.URL);
            await pages.pafInstitutionOwnerPage.answerInstitutionOwnerKnowledge(c.YES, c.TEXT_VALUE);
            await pages.pafDoesThePersonOwnACarOrOtherVehiclePage.answerPersonOwnsVehicle(c.YES);
            await pages.pafPersonTransportVehicleTypePage.answerPersonVehicleType('Motorbike');
            await pages.pafWhatAreTheVehiclesDetailsPage.answerPersonVehicleDetails(c.TEXT_VALUE);
            await pages.pafPleaseTellUsAnythingElseAboutThePersonYouAreReportingThatYouThinkWeShouldKnowPage.answerAdditionalPersonInformation(c.TEXT_VALUE);
            await pages.pafDoYouWantToTellUsAboutAnotherPersonWhoIsInvolvedInTheSameCrimePage.answerAnotherPersonInvolved(c.YES);
            await pages.pafAdditionalPersonNamePage.answerAdditionalPersonName(c.FIRST_NAME, c.LAST_NAME, c.NICKNAME);
            await pages.pafAdditionalPersonDobPage.answerAdditionalPersonDateOfBirth(c.DOB);
            await pages.pafAdditionalPersonAgePage.answerAdditionalPersonAge('45-54');
            await pages.pafAdditionalPersonNationalityPage.answerAdditionalPersonNationality(c.NATIONALITY);
            await pages.pafAdditionalPersonGenderPage.answerAdditionalPersonGender('Female');
            await pages.pafAdditionalPersonIdPage.answerAdditionalPersonIdentification(c.TEXT_VALUE);
            await pages.pafTheOrganisationPage.answerReportOrganisation(c.YES);
            await pages.pafWhatIsTheCompanyBusinessOrEducationProviderIfKnownPage.answerOrganisationName(c.COMPANY_NAME);
            await pages.pafWhatIsTheAddressOfTheCompanyBusinessOrEducationProviderIfKnownPage.answerOrganisationAddress(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE);
            await pages.pafEnterTheCompanyBusinessOrEducationProvidersContactDetailsIfKnownPage.answerOrganisationContactDetails(c.TELEPHONE, c.SAS_HOF_EMAIL, c.WEBSITE);
            await pages.pafWhatIsTheTypeOfCompanyBusinessOrEducationProviderPage.answerOrganisationType(c.ORGANISATION_TYPE);
            await pages.pafOrganisationCompanyOwnerPage.answerOrganisationOwnerKnowledge(c.YES);
            await pages.pafPleaseTellUsAnythingElseAboutTheCompanyBusinessOrEducationProviderThatYouThinkWeShouldKnowPage.answerAdditionalOrganisationInformation(c.TEXT_VALUE);
            await pages.pafDoYouWantToTellUsAboutAnotherCompanyBusinessOrEducationProviderThatIsInvolvedInTheSameCrimePage.answerAnotherOrganisationInvolved(c.YES, c.TEXT_VALUE);
            await pages.pafOtherInformationPage.answerOtherInformation(c.TEXT_VALUE);
            await pages.pafDoYouWantToReportAnotherCrimeByTheSamePersonOrBusinessPage.answerAnotherCrime(c.YES, c.TEXT_VALUE);
            await pages.pafPleaseAttachAnyDocumentsWhichMayHelpUsInvestigateThisCrimePage.answerAttachments('3');
            await pages.pafAboutYouPage.answerHowDidYouFindOutAboutTheCrime(c.TEXT_VALUE);
            await pages.pafDoesAnyoneElseKnowAboutTheCrimePage.answerDoesAnyoneElseKnow(c.TEXT_VALUE);
            await pages.pafHaveYouReportedTheCrimeBeforePage.answerHaveYouReportedBefore(c.TEXT_VALUE);
            await pages.pafHowDoYouKnowThisPersonThesePeoplePage.answerHowDoYouKnowThePerson(c.TEXT_VALUE);
            await pages.pafCanWeActOnThisInformationWithoutPuttingYouOrOthersAtRiskPage.answerCanActWithoutRisk(c.YES);
            await pages.pafPleaseProvideYourDetailsPage.answerAboutYouDetails(c.FIRST_NAME, c.LAST_NAME);
            await pages.pafWhatIsYourDateOfBirthPage.answerAboutYouDateOfBirth(c.DOB);
            await pages.pafWhatIsYourNationalityPage.answerAboutYouNationality(c.NATIONALITY);
            await pages.pafWhatIsYourGenderPage.answerAboutYouGender('Male');
            await pages.pafCanWeContactYouIfRequiredToDiscussTheInformationYouHaveProvidedPage.answerAboutYouContactDetails(c.YES);
            await pages.pafAreYouOver18Page.answerAboutYouOver18(c.YES, c.TELEPHONE, c.TEXT_VALUE);
            break;
        case 'Smuggling - Select all checkboxes (travelling person)':
            await pages.pafWhatIsTheCrimeYouAreReportingPage.answerCrimeType('Smuggling all');
            await pages.pafAreThereChildrenInvolvedAChildIsAnyoneUnder18YearsOfAgePage.answerChildrenInvolved(c.YES);
            await pages.pafWhenIsTheCrimeHappeningPage.answerWhenCrimeHappens('Happening now', c.TEXT_VALUE);
            await pages.pafDoesTheCrimeInvolveAnyVehiclesTransportOrTravelPage.answerTransportInvolvement('Vehicle, Train');
            await pages.pafCrimeTransportVehicleTypePage.answerVehicleType('Unaccompanied trailer');
            await pages.pafWhatAreTheVehicleDetailsPage.answerVehicleDetails(c.TEXT_VALUE);
            await pages.pafWhatAreTheTrainDetailsPage.answerTrainDetails(c.TRAIN_COMPANY, c.COUNTRY, c.TEXT_VALUE, c.DEPARTURE_TIME, c.ARRIVAL_TIME);
            await pages.pafTellUsWhichOfTheFollowingTheCrimeInvolvesPage.answerDeliveryInvolvement('Post');
            await pages.pafDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage.answerCrimeLocation(c.YES, c.COUNTRY_UK, c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE, c.TELEPHONE);
            await pages.pafDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage.answerAnotherCrimeLocation(c.NO, c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE, c.TELEPHONE, c.COUNTRY_UK);
            await pages.pafThePersonPage.answerReportIndividual(c.YES);
            await pages.pafPersonNamePage.answerPersonName(c.FIRST_NAME, c.LAST_NAME, c.NICKNAME);
            await pages.pafPersonDobPage.answerPersonDateOfBirth(c.DOB);
            await pages.pafPersonAgePage.answerPersonAge('0-17');
            await pages.pafPersonNationalityPage.answerPersonNationality(c.NATIONALITY);
            await pages.pafWhatIsThePersonsPlaceOfBirthPage.answerPersonPlaceOfBirth(c.COUNTRY);
            await pages.pafPersonGenderPage.answerPersonGender('Female');
            await pages.pafPersonIdPage.answerPersonIdentification(c.TEXT_VALUE);
            await pages.pafWhereIsThePersonNowPage.answerPersonCurrentLocation('Travelling to the UK');
            await pages.pafTravellingToTheUKPage.answerPersonTravellingFrom(c.COUNTRY, c.TRAVEL_DETAILS);
            await pages.pafDoYouKnowIfThePersonHasAJobPage.answerJobStatus(c.YES);
            await pages.pafWhatTypeOfJobOrOccupationDoesThePersonHavePage.answerOccupationType(c.OCCUPATION);
            await pages.pafWhatHoursOfTheDayDoesThePersonWorkPage.answerWorkHours(c.TEXT_VALUE);
            await pages.pafWhatDaysDoesThePersonWorkPage.answerWorkDays(c.TEXT_VALUE);
            await pages.pafDoYouKnowWhereThePersonWorksPage.answerWorkLocationKnown(c.YES);
            await pages.pafWhatIsTheNameOfTheCompanyThePersonWorksAtPage.answerEmployerCompanyName(c.TEXT_VALUE);
            await pages.pafWhatIsTheCompanysContactDetailsIfKnownPage.answerEmployerCompanyContactDetails(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE, c.TELEPHONE);
            await pages.pafPersonOccupationCompanyOwnerPage.answerCompanyOwnerKnowledge(c.YES);
            await pages.pafDoesThePersonStudyPage.answerStudyStatus(c.YES);
            await pages.pafDoYouKnowTheCourseOrTheSubjectOfStudyPage.answerStudySubject(c.TEXT_VALUE);
            await pages.pafDoesThePersonStudyInTheUKPage.answerStudyInUk(c.YES);
            await pages.pafWhatHoursOfTheDayDoesThePersonStudyPage.answerStudyHours(c.TEXT_VALUE);
            await pages.pafWhatDaysDoesThePersonStudyPage.answerStudyDays(c.TEXT_VALUE);
            await pages.pafDoYouKnowWhereInTheUKThePersonStudiesPage.answerStudyLocationKnown(c.YES);
            await pages.pafWhatIsTheNameOfCollegeOrUniversityPage.answerInstitutionName(c.TEXT_VALUE);
            await pages.pafWhatIsTheInstitutionsAddressIfKnownPage.answerInstitutionAddress(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE);
            await pages.pafWhatIsTheInstitutionsContactDetailsIfKnownPage.answerInstitutionContactDetails(c.TELEPHONE, c.SAS_HOF_EMAIL, c.URL);
            await pages.pafInstitutionOwnerPage.answerInstitutionOwnerKnowledge(c.YES, c.TEXT_VALUE);
            await pages.pafDoesThePersonOwnACarOrOtherVehiclePage.answerPersonOwnsVehicle(c.YES);
            await pages.pafPersonTransportVehicleTypePage.answerPersonVehicleType('Motorbike');
            await pages.pafWhatAreTheVehiclesDetailsPage.answerPersonVehicleDetails(c.TEXT_VALUE);
            await pages.pafPleaseTellUsAnythingElseAboutThePersonYouAreReportingThatYouThinkWeShouldKnowPage.answerAdditionalPersonInformation(c.TEXT_VALUE);
            await pages.pafDoYouWantToTellUsAboutAnotherPersonWhoIsInvolvedInTheSameCrimePage.answerAnotherPersonInvolved(c.YES);
            await pages.pafAdditionalPersonNamePage.answerAdditionalPersonName(c.FIRST_NAME, c.LAST_NAME, c.NICKNAME);
            await pages.pafAdditionalPersonDobPage.answerAdditionalPersonDateOfBirth(c.DOB);
            await pages.pafAdditionalPersonAgePage.answerAdditionalPersonAge('45-54');
            await pages.pafAdditionalPersonNationalityPage.answerAdditionalPersonNationality(c.NATIONALITY);
            await pages.pafAdditionalPersonGenderPage.answerAdditionalPersonGender('Male');
            await pages.pafAdditionalPersonIdPage.answerAdditionalPersonIdentification(c.TEXT_VALUE);
            await pages.pafTheOrganisationPage.answerReportOrganisation(c.YES);
            await pages.pafWhatIsTheCompanyBusinessOrEducationProviderIfKnownPage.answerOrganisationName(c.COMPANY_NAME);
            await pages.pafWhatIsTheAddressOfTheCompanyBusinessOrEducationProviderIfKnownPage.answerOrganisationAddress(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE);
            await pages.pafEnterTheCompanyBusinessOrEducationProvidersContactDetailsIfKnownPage.answerOrganisationContactDetails(c.TELEPHONE, c.SAS_HOF_EMAIL, c.WEBSITE);
            await pages.pafWhatIsTheTypeOfCompanyBusinessOrEducationProviderPage.answerOrganisationType(c.ORGANISATION_TYPE);
            await pages.pafOrganisationCompanyOwnerPage.answerOrganisationOwnerKnowledge(c.YES);
            await pages.pafPleaseTellUsAnythingElseAboutTheCompanyBusinessOrEducationProviderThatYouThinkWeShouldKnowPage.answerAdditionalOrganisationInformation(c.TEXT_VALUE);
            await pages.pafDoYouWantToTellUsAboutAnotherCompanyBusinessOrEducationProviderThatIsInvolvedInTheSameCrimePage.answerAnotherOrganisationInvolved(c.YES, c.TEXT_VALUE);
            await pages.pafOtherInformationPage.answerOtherInformation(c.TEXT_VALUE);
            await pages.pafDoYouWantToReportAnotherCrimeByTheSamePersonOrBusinessPage.answerAnotherCrime(c.YES, c.TEXT_VALUE);
            await pages.pafPleaseAttachAnyDocumentsWhichMayHelpUsInvestigateThisCrimePage.answerAttachments('2');
            await pages.pafAboutYouPage.answerHowDidYouFindOutAboutTheCrime(c.TEXT_VALUE);
            await pages.pafDoesAnyoneElseKnowAboutTheCrimePage.answerDoesAnyoneElseKnow(c.TEXT_VALUE);
            await pages.pafHaveYouReportedTheCrimeBeforePage.answerHaveYouReportedBefore(c.TEXT_VALUE);
            await pages.pafHowDoYouKnowThisPersonThesePeoplePage.answerHowDoYouKnowThePerson(c.TEXT_VALUE);
            await pages.pafCanWeActOnThisInformationWithoutPuttingYouOrOthersAtRiskPage.answerCanActWithoutRisk(c.YES);
            await pages.pafPleaseProvideYourDetailsPage.answerAboutYouDetails(c.FIRST_NAME, c.LAST_NAME);
            await pages.pafWhatIsYourDateOfBirthPage.answerAboutYouDateOfBirth(c.DOB);
            await pages.pafWhatIsYourNationalityPage.answerAboutYouNationality(c.NATIONALITY);
            await pages.pafWhatIsYourGenderPage.answerAboutYouGender('Other');
            await pages.pafCanWeContactYouIfRequiredToDiscussTheInformationYouHaveProvidedPage.answerAboutYouContactDetails(c.YES);
            await pages.pafAreYouOver18Page.answerAboutYouOver18(c.YES, c.TELEPHONE, c.TEXT_VALUE);
            break;
        case 'Immigration crime - Select all checkboxes (no person or organisation)':
            await pages.pafWhatIsTheCrimeYouAreReportingPage.answerCrimeType('Immigration all');
            await pages.pafAreThereChildrenInvolvedAChildIsAnyoneUnder18YearsOfAgePage.answerChildrenInvolved(c.NO);
            await pages.pafWhenIsTheCrimeHappeningPage.answerWhenCrimeHappens('Ongoing', c.TEXT_VALUE);
            await pages.pafDoesTheCrimeInvolveAnyVehiclesTransportOrTravelPage.answerTransportInvolvement('Aeroplane');
            await pages.pafWhatAreTheAeroplaneDetailsPage.answerAeroplaneDetails(c.AIRLINE, c.FLIGHT_NUMBER, c.COUNTRY, c.TEXT_VALUE, c.DEPARTURE_TIME, c.ARRIVAL_TIME);
            await pages.pafTellUsWhichOfTheFollowingTheCrimeInvolvesPage.answerDeliveryInvolvement('Express mail/courier');
            await pages.pafDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage.answerCrimeLocation(c.NO, c.COUNTRY_UK, c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY,c.POSTCODE, c.TELEPHONE);
            await pages.pafDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage.answerAnotherCrimeLocation('N/A', c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE, c.TELEPHONE, c.COUNTRY_UK);
            await pages.pafThePersonPage.answerReportIndividual(c.NO);
            await pages.pafTheOrganisationPage.answerReportOrganisation(c.NO);
            await pages.pafOtherInformationPage.answerOtherInformation(c.TEXT_VALUE);
            await pages.pafDoYouWantToReportAnotherCrimeByTheSamePersonOrBusinessPage.answerAnotherCrime(c.NO, c.TEXT_VALUE);
            await pages.pafPleaseAttachAnyDocumentsWhichMayHelpUsInvestigateThisCrimePage.answerAttachments('1');
            await pages.pafAboutYouPage.answerHowDidYouFindOutAboutTheCrime(c.TEXT_VALUE);
            await pages.pafDoesAnyoneElseKnowAboutTheCrimePage.answerDoesAnyoneElseKnow(c.TEXT_VALUE);
            await pages.pafHaveYouReportedTheCrimeBeforePage.answerHaveYouReportedBefore(c.TEXT_VALUE);
            await pages.pafHowDoYouKnowThisPersonThesePeoplePage.answerHowDoYouKnowThePerson(c.TEXT_VALUE);
            await pages.pafCanWeActOnThisInformationWithoutPuttingYouOrOthersAtRiskPage.answerCanActWithoutRisk(c.NO);
            await pages.pafPleaseProvideYourDetailsPage.answerAboutYouDetails(c.FIRST_NAME, c.LAST_NAME);
            await pages.pafWhatIsYourDateOfBirthPage.answerAboutYouDateOfBirth(c.DOB);
            await pages.pafWhatIsYourNationalityPage.answerAboutYouNationality(c.NATIONALITY);
            await pages.pafWhatIsYourGenderPage.answerAboutYouGender('Female');
            await pages.pafCanWeContactYouIfRequiredToDiscussTheInformationYouHaveProvidedPage.answerAboutYouContactDetails(c.YES);
            await pages.pafAreYouOver18Page.answerAboutYouOver18(c.NO, c.TELEPHONE, c.TEXT_VALUE);
            break;
        case 'Smuggling - Select all checkboxes (future crime, no person or organisation)':
            await pages.pafWhatIsTheCrimeYouAreReportingPage.answerCrimeType('Smuggling all');
            await pages.pafAreThereChildrenInvolvedAChildIsAnyoneUnder18YearsOfAgePage.answerChildrenInvolved(c.NO);
            await pages.pafWhenIsTheCrimeHappeningPage.answerWhenCrimeHappens('Not yet happened', c.TEXT_VALUE);
            await pages.pafWhenWillTheCrimeHappenPage.answerWhenCrimeWillHappen('In the next 24 hours');
            await pages.pafDoesTheCrimeInvolveAnyVehiclesTransportOrTravelPage.answerTransportInvolvement('Boat, Train, Vehicle');
            await pages.pafCrimeTransportVehicleTypePage.answerVehicleType('HGV tanker');
            await pages.pafWhatAreTheVehicleDetailsPage.answerVehicleDetails(c.TEXT_VALUE);
            await pages.pafWhatIsTheBoatTypePage.answerBoatType('Dinghy');
            await pages.pafWhatAreTheBoatDetailsPage.answerBoatDetails(c.TEXT_VALUE, c.COUNTRY, c.DEPARTURE_TIME, c.ARRIVAL_TIME);
            await pages.pafWhatAreTheTrainDetailsPage.answerTrainDetails(c.TRAIN_COMPANY, c.COUNTRY, c.TEXT_VALUE, c.DEPARTURE_TIME, c.ARRIVAL_TIME);
            await pages.pafTellUsWhichOfTheFollowingTheCrimeInvolvesPage.answerDeliveryInvolvement('None of these');
            await pages.pafDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage.answerCrimeLocation(c.NO, c.COUNTRY_UK, c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY,c.POSTCODE, c.TELEPHONE);
            await pages.pafDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage.answerAnotherCrimeLocation('N/A',c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE, c.TELEPHONE, c.COUNTRY_UK);
            await pages.pafThePersonPage.answerReportIndividual(c.NO);
            await pages.pafTheOrganisationPage.answerReportOrganisation(c.NO);
            await pages.pafOtherInformationPage.answerOtherInformation(c.TEXT_VALUE);
            await pages.pafDoYouWantToReportAnotherCrimeByTheSamePersonOrBusinessPage.answerAnotherCrime(c.NO, c.TEXT_VALUE);
            await pages.pafPleaseAttachAnyDocumentsWhichMayHelpUsInvestigateThisCrimePage.answerAttachments('1');
            await pages.pafAboutYouPage.answerHowDidYouFindOutAboutTheCrime(c.TEXT_VALUE);
            await pages.pafDoesAnyoneElseKnowAboutTheCrimePage.answerDoesAnyoneElseKnow(c.TEXT_VALUE);
            await pages.pafHaveYouReportedTheCrimeBeforePage.answerHaveYouReportedBefore(c.TEXT_VALUE);
            await pages.pafHowDoYouKnowThisPersonThesePeoplePage.answerHowDoYouKnowThePerson(c.TEXT_VALUE);
            await pages.pafCanWeActOnThisInformationWithoutPuttingYouOrOthersAtRiskPage.answerCanActWithoutRisk(c.NO);
            await pages.pafPleaseProvideYourDetailsPage.answerAboutYouDetails(c.FIRST_NAME, c.LAST_NAME);
            await pages.pafWhatIsYourDateOfBirthPage.answerAboutYouDateOfBirth(c.DOB);
            await pages.pafWhatIsYourNationalityPage.answerAboutYouNationality(c.NATIONALITY);
            await pages.pafWhatIsYourGenderPage.answerAboutYouGender('Prefer not to say');
            await pages.pafCanWeContactYouIfRequiredToDiscussTheInformationYouHaveProvidedPage.answerAboutYouContactDetails(c.YES);
            await pages.pafAreYouOver18Page.answerAboutYouOver18(c.NO, c.TELEPHONE, c.TEXT_VALUE);
            break;
        case 'Immigration crime - Illegal workers, lied on application & other immigration crimes':
            await pages.pafWhatIsTheCrimeYouAreReportingPage.answerCrimeType('Immigration Crime - Illegal workers, Lied on application, Other immigration crimes');
            await pages.pafAreThereChildrenInvolvedAChildIsAnyoneUnder18YearsOfAgePage.answerChildrenInvolved("I don't know");
            await pages.pafWhenIsTheCrimeHappeningPage.answerWhenCrimeHappens('Not yet happened', c.TEXT_VALUE);
            await pages.pafWhenWillTheCrimeHappenPage.answerWhenCrimeWillHappen('Date more than 24 hours in the future');
            await pages.pafTellUsTheTimeAndDateTheCrimeWillHappenIfYouKnowThemPage.answerCrimeDateTime(c.FUTURE_DATE, c.TIME_HOUR, c.TIME_MINUTE);
            await pages.pafIfYouHaveAnyMoreInformationAboutWhenItIsHappeningPleaseTellUsHerePage.answerAdditionalCrimeTimeInformation(c.TEXT_VALUE);
            await pages.pafDoesTheCrimeInvolveAnyVehiclesTransportOrTravelPage.answerTransportInvolvement('Vehicle');
            await pages.pafCrimeTransportVehicleTypePage.answerVehicleType('Van (other)');
            await pages.pafWhatAreTheVehicleDetailsPage.answerVehicleDetails(c.TEXT_VALUE);
            await pages.pafTellUsWhichOfTheFollowingTheCrimeInvolvesPage.answerDeliveryInvolvement('Freight or cargo');
            await pages.pafDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage.answerCrimeLocation(c.YES, c.COUNTRY_UK, c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE, c.TELEPHONE);
            await pages.pafDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage.answerAnotherCrimeLocation(c.YES, c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE, c.TELEPHONE, c.COUNTRY_UK);
            await pages.pafThePersonPage.answerReportIndividual(c.YES);
            await pages.pafPersonNamePage.answerPersonName(c.FIRST_NAME, c.LAST_NAME, c.NICKNAME);
            await pages.pafPersonDobPage.answerPersonDateOfBirth(c.DOB);
            await pages.pafPersonAgePage.answerPersonAge('25-34');
            await pages.pafPersonNationalityPage.answerPersonNationality(c.NATIONALITY);
            await pages.pafWhatIsThePersonsPlaceOfBirthPage.answerPersonPlaceOfBirth(c.COUNTRY);
            await pages.pafPersonGenderPage.answerPersonGender('Other');
            await pages.pafPersonIdPage.answerPersonIdentification(c.TEXT_VALUE);
            await pages.pafWhereIsThePersonNowPage.answerPersonCurrentLocation('Outside the UK');
            await pages.pafWhatIsThePersonsAddressOutsideUKPage.answerPersonAddressOutsideUk(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE, c.COUNTRY);
            await pages.pafPersonWhatTypeOfAddressIsItOutsideUkPage.answerPersonAddressTypeOutsideUk('Relative');
            await pages.pafPersonContactDetailsOutsideUkPage.answerPersonContactDetailsOutsideUk(c.TELEPHONE, c.SAS_HOF_EMAIL);
            await pages.pafDoYouKnowIfThePersonHasAJobPage.answerJobStatus(c.YES);
            await pages.pafWhatTypeOfJobOrOccupationDoesThePersonHavePage.answerOccupationType(c.OCCUPATION);
            await pages.pafWhatHoursOfTheDayDoesThePersonWorkPage.answerWorkHours(c.TEXT_VALUE);
            await pages.pafWhatDaysDoesThePersonWorkPage.answerWorkDays(c.TEXT_VALUE);
            await pages.pafDoYouKnowWhereThePersonWorksPage.answerWorkLocationKnown(c.YES);
            await pages.pafWhatIsTheNameOfTheCompanyThePersonWorksAtPage.answerEmployerCompanyName(c.TEXT_VALUE);
            await pages.pafWhatIsTheCompanysContactDetailsIfKnownPage.answerEmployerCompanyContactDetails(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE, c.TELEPHONE);
            await pages.pafPersonOccupationCompanyOwnerPage.answerCompanyOwnerKnowledge(c.YES);
            await pages.pafDoesThePersonStudyPage.answerStudyStatus(c.YES);
            await pages.pafDoYouKnowTheCourseOrTheSubjectOfStudyPage.answerStudySubject(c.TEXT_VALUE);
            await pages.pafDoesThePersonStudyInTheUKPage.answerStudyInUk(c.YES);
            await pages.pafWhatHoursOfTheDayDoesThePersonStudyPage.answerStudyHours(c.TEXT_VALUE);
            await pages.pafWhatDaysDoesThePersonStudyPage.answerStudyDays(c.TEXT_VALUE);
            await pages.pafDoYouKnowWhereInTheUKThePersonStudiesPage.answerStudyLocationKnown(c.YES);
            await pages.pafWhatIsTheNameOfCollegeOrUniversityPage.answerInstitutionName(c.TEXT_VALUE);
            await pages.pafWhatIsTheInstitutionsAddressIfKnownPage.answerInstitutionAddress(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE);
            await pages.pafWhatIsTheInstitutionsContactDetailsIfKnownPage.answerInstitutionContactDetails(c.TELEPHONE, c.SAS_HOF_EMAIL, c.URL);
            await pages.pafInstitutionOwnerPage.answerInstitutionOwnerKnowledge(c.YES, c.TEXT_VALUE);
            await pages.pafDoesThePersonOwnACarOrOtherVehiclePage.answerPersonOwnsVehicle(c.YES);
            await pages.pafPersonTransportVehicleTypePage.answerPersonVehicleType('Caravan');
            await pages.pafWhatAreTheVehiclesDetailsPage.answerPersonVehicleDetails(c.TEXT_VALUE);
            await pages.pafPleaseTellUsAnythingElseAboutThePersonYouAreReportingThatYouThinkWeShouldKnowPage.answerAdditionalPersonInformation(c.TEXT_VALUE);
            await pages.pafDoYouWantToTellUsAboutAnotherPersonWhoIsInvolvedInTheSameCrimePage.answerAnotherPersonInvolved(c.YES);
            await pages.pafAdditionalPersonNamePage.answerAdditionalPersonName(c.FIRST_NAME, c.LAST_NAME, c.NICKNAME);
            await pages.pafAdditionalPersonDobPage.answerAdditionalPersonDateOfBirth(c.DOB);
            await pages.pafAdditionalPersonAgePage.answerAdditionalPersonAge('55-64');
            await pages.pafAdditionalPersonNationalityPage.answerAdditionalPersonNationality(c.NATIONALITY);
            await pages.pafAdditionalPersonGenderPage.answerAdditionalPersonGender('Other');
            await pages.pafAdditionalPersonIdPage.answerAdditionalPersonIdentification(c.TEXT_VALUE);
            await pages.pafTheOrganisationPage.answerReportOrganisation(c.YES);
            await pages.pafWhatIsTheCompanyBusinessOrEducationProviderIfKnownPage.answerOrganisationName(c.COMPANY_NAME);
            await pages.pafWhatIsTheAddressOfTheCompanyBusinessOrEducationProviderIfKnownPage.answerOrganisationAddress(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE);
            await pages.pafEnterTheCompanyBusinessOrEducationProvidersContactDetailsIfKnownPage.answerOrganisationContactDetails(c.TELEPHONE, c.SAS_HOF_EMAIL, c.WEBSITE);
            await pages.pafWhatIsTheTypeOfCompanyBusinessOrEducationProviderPage.answerOrganisationType(c.ORGANISATION_TYPE);
            await pages.pafOrganisationCompanyOwnerPage.answerOrganisationOwnerKnowledge(c.YES);
            await pages.pafPleaseTellUsAnythingElseAboutTheCompanyBusinessOrEducationProviderThatYouThinkWeShouldKnowPage.answerAdditionalOrganisationInformation(c.TEXT_VALUE);
            await pages.pafDoYouWantToTellUsAboutAnotherCompanyBusinessOrEducationProviderThatIsInvolvedInTheSameCrimePage.answerAnotherOrganisationInvolved(c.YES, c.TEXT_VALUE);
            await pages.pafOtherInformationPage.answerOtherInformation(c.TEXT_VALUE);
            await pages.pafDoYouWantToReportAnotherCrimeByTheSamePersonOrBusinessPage.answerAnotherCrime(c.YES, c.TEXT_VALUE);
            await pages.pafPleaseAttachAnyDocumentsWhichMayHelpUsInvestigateThisCrimePage.answerAttachments('None');
            await pages.pafAboutYouPage.answerHowDidYouFindOutAboutTheCrime(c.TEXT_VALUE);
            await pages.pafDoesAnyoneElseKnowAboutTheCrimePage.answerDoesAnyoneElseKnow(c.TEXT_VALUE);
            await pages.pafHaveYouReportedTheCrimeBeforePage.answerHaveYouReportedBefore(c.TEXT_VALUE);
            await pages.pafHowDoYouKnowThisPersonThesePeoplePage.answerHowDoYouKnowThePerson(c.TEXT_VALUE);
            await pages.pafCanWeActOnThisInformationWithoutPuttingYouOrOthersAtRiskPage.answerCanActWithoutRisk(c.YES);
            await pages.pafPleaseProvideYourDetailsPage.answerAboutYouDetails(c.FIRST_NAME, c.LAST_NAME);
            await pages.pafWhatIsYourDateOfBirthPage.answerAboutYouDateOfBirth(c.DOB);
            await pages.pafWhatIsYourNationalityPage.answerAboutYouNationality(c.NATIONALITY);
            await pages.pafWhatIsYourGenderPage.answerAboutYouGender('Male');
            await pages.pafCanWeContactYouIfRequiredToDiscussTheInformationYouHaveProvidedPage.answerAboutYouContactDetails(c.YES);
            await pages.pafAreYouOver18Page.answerAboutYouOver18(c.YES, c.TELEPHONE, c.TEXT_VALUE);
            break;
        default:
            throw new Error(`Unknown PAF scenario description: ${testScenarios}`);
    }
    await pages.pafCheckYourAnswersBeforeSubmittingYourApplicationPage.clickConfirmSubmission();
    await pages.pafDeclarationPage.submitApplication();
});

Then('I am navigated to {string} page', async ({ pages }, expectedPageHeaderText: string) => {
  const actualPageHeaderTextLocator = pages.pafDeclarationPage.headerText;
  await expect(actualPageHeaderTextLocator).toHaveText(expectedPageHeaderText);
});