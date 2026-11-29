import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { Pages, test } from '../fixture/fixtures';

export const { Given, Then, When } = createBdd(test);

Given('I visit the Public Allegations Form page', async ({ pages }) => {
    await pages.pafReportAnImmigrationOrCustomsCrimePublicAllegationsFormPage.openPaf();
});


/// ******************************************************** Start ********************************************************
When('I select continue', async ({ pages, page }) => {
    await pages.basePage.clickContinueButton();
});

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
            await pages.pafAreThereChildrenInvolvedAChildIsAnyoneUnder18YearsOfAgePage.answerChildrenInvolved('Yes');
            break;
        case 'When is the crime happening?':
            await pages.pafWhenIsTheCrimeHappeningPage.answerWhenCrimeHappens('Already happened');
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
            await pages.pafWhatAreTheVehicleDetailsPage.answerVehicleDetails();
            break;
        case 'What is the boat type?':
            await pages.pafWhatIsTheBoatTypePage.answerBoatType('Containership');
            break;
        case 'What are the boat details?':
            await pages.pafWhatAreTheBoatDetailsPage.answerBoatDetails();
            break;
        case 'What are the train details?':
            await pages.pafWhatAreTheTrainDetailsPage.answerTrainDetails();
            break;
        case 'What are the aeroplane details?':
            await pages.pafWhatAreTheAeroplaneDetailsPage.answerAeroplaneDetails();
            break;
        case 'Tell us which of the following the crime involves:':
            await pages.pafTellUsWhichOfTheFollowingTheCrimeInvolvesPage.answerDeliveryInvolvement('Freight or cargo');
            break;
        case 'Do you know where the crime takes place, took place or will take place?':
            await pages.pafDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage.answerCrimeLocation('Yes');
            break;
        case 'Do you want to tell us about another location where the crime is taking place?':
            await pages.pafDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage.answerAnotherCrimeLocation('Yes');
            break;
        case 'The Person':
            await pages.pafThePersonPage.answerReportIndividual('Yes');
            break;
        case "What is the person's name?":
            if (addPersonPath) {
                await pages.pafAdditionalPersonNamePage.answerAdditionalPersonName();
            } else {
                await pages.pafPersonNamePage.answerPersonName();
            }
            break;
        case "What is the person's date of birth?":
            if (addPersonPath) {
                await pages.pafAdditionalPersonDobPage.answerAdditionalPersonDateOfBirth();
            } else {
                await pages.pafPersonDobPage.answerPersonDateOfBirth();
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
                await pages.pafAdditionalPersonNationalityPage.answerAdditionalPersonNationality();
            } else {
                await pages.pafPersonNationalityPage.answerPersonNationality();
            }
            break;
        case "What is the person's place of birth?":
            await pages.pafWhatIsThePersonsPlaceOfBirthPage.answerPersonPlaceOfBirth();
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
                await pages.pafAdditionalPersonIdPage.answerAdditionalPersonIdentification();
            } else {
                await pages.pafPersonIdPage.answerPersonIdentification();
            }
            break;
        case 'Where is the person now?':
            await pages.pafWhereIsThePersonNowPage.answerPersonCurrentLocation('In the UK');
            break;
        case "What is the person's address (UK)?":
            await pages.pafWhatIsThePersonsAddressUKPage.answerPersonAddressUk();
            break;
        case 'What type of address is it?':
            await pages.pafPersonWhatTypeOfAddressIsItPage.answerPersonAddressType('Home address');
            break;
        case "What is the person's contact details (if known)":
            await pages.pafPersonContactDetailsPage.answerPersonContactDetails();
            break;
        case 'Do you know if the person has a job?':
            await pages.pafDoYouKnowIfThePersonHasAJobPage.answerJobStatus('Yes');
            break;
        case 'What type of job or occupation does the person have?':
            await pages.pafWhatTypeOfJobOrOccupationDoesThePersonHavePage.answerOccupationType();
            break;
        case 'What hours of the day does the person work?':
            await pages.pafWhatHoursOfTheDayDoesThePersonWorkPage.answerWorkHours();
            break;
        case 'What days does the person work?':
            await pages.pafWhatDaysDoesThePersonWorkPage.answerWorkDays();
            break;
        case 'Do you know where the person works?':
            await pages.pafDoYouKnowWhereThePersonWorksPage.answerWorkLocationKnown('Yes');
            break;
        case 'What is the name of the company the person works at?':
            await pages.pafWhatIsTheNameOfTheCompanyThePersonWorksAtPage.answerEmployerCompanyName();
            break;
        case "What is the company's contact details (if known)?":
            await pages.pafWhatIsTheCompanysContactDetailsIfKnownPage.answerEmployerCompanyContactDetails();
            break;
        case 'Company Owner':
            await pages.pafPersonOccupationCompanyOwnerPage.answerCompanyOwnerKnowledge('Yes');
            break;
        case 'Does the person study?':
            await pages.pafDoesThePersonStudyPage.answerStudyStatus('Yes');
            break;
        case 'Do you know the course or the subject of study?':
            await pages.pafDoYouKnowTheCourseOrTheSubjectOfStudyPage.answerStudySubject();
            break;
        case 'Does the person study in the UK?':
            await pages.pafDoesThePersonStudyInTheUKPage.answerStudyInUk('Yes');
            break;
        case 'What hours of the day does the person study?':
            await pages.pafWhatHoursOfTheDayDoesThePersonStudyPage.answerStudyHours();
            break;
        case 'What days does the person study?':
            await pages.pafWhatDaysDoesThePersonStudyPage.answerStudyDays();
            break;
        case 'Do you know where in the UK the person studies?':
            await pages.pafDoYouKnowWhereInTheUKThePersonStudiesPage.answerStudyLocationKnown('Yes');
            break;
        case 'What is the name of college or university?':
            await pages.pafWhatIsTheNameOfCollegeOrUniversityPage.answerInstitutionName();
            break;
        case "What is the institution's address (if known)?":
            await pages.pafWhatIsTheInstitutionsAddressIfKnownPage.answerInstitutionAddress();
            break;
        case "What is the institution's contact details (if known)?":
            await pages.pafWhatIsTheInstitutionsContactDetailsIfKnownPage.answerInstitutionContactDetails();
            break;
        case 'Institution Owner':
            await pages.pafInstitutionOwnerPage.answerInstitutionOwnerKnowledge('Yes');
            break;
        case 'Does the person own a car or other vehicle?':
            await pages.pafDoesThePersonOwnACarOrOtherVehiclePage.answerPersonOwnsVehicle('Yes');
            break;
        case "What are the vehicle's details?":
            await pages.pafWhatAreTheVehiclesDetailsPage.answerPersonVehicleDetails();
            break;
        case 'Please tell us anything else about the person you are reporting that you think we should know':
            await pages.pafPleaseTellUsAnythingElseAboutThePersonYouAreReportingThatYouThinkWeShouldKnowPage.answerAdditionalPersonInformation();
            break;
        case 'Do you want to tell us about another person who is involved in the same crime?':
            await pages.pafDoYouWantToTellUsAboutAnotherPersonWhoIsInvolvedInTheSameCrimePage.answerAnotherPersonInvolved('Yes');
            break;
        case 'The Organisation':
            await pages.pafTheOrganisationPage.answerReportOrganisation('Yes');
            break;
        case 'What is the company, business or education provider (if known)?':
            await pages.pafWhatIsTheCompanyBusinessOrEducationProviderIfKnownPage.answerOrganisationName();
            break;
        case 'What is the address of the company, business or education provider (if known)?':
            await pages.pafWhatIsTheAddressOfTheCompanyBusinessOrEducationProviderIfKnownPage.answerOrganisationAddress();
            break;
        case "Enter the company, business or education provider's contact details (if known)":
            await pages.pafEnterTheCompanyBusinessOrEducationProvidersContactDetailsIfKnownPage.answerOrganisationContactDetails();
            break;
        case 'What is the type of company, business or education provider?':
            await pages.pafWhatIsTheTypeOfCompanyBusinessOrEducationProviderPage.answerOrganisationType();
            break;
        case 'Company owner':
            await pages.pafOrganisationCompanyOwnerPage.answerOrganisationOwnerKnowledge('Yes');
            break;
        case 'Please tell us anything else about the company, business or education provider that you think we should know':
            await pages.pafPleaseTellUsAnythingElseAboutTheCompanyBusinessOrEducationProviderThatYouThinkWeShouldKnowPage.answerAdditionalOrganisationInformation();
            break;
        case 'Do you want to tell us about another company, business or education provider that is involved in the same crime?':
            await pages.pafDoYouWantToTellUsAboutAnotherCompanyBusinessOrEducationProviderThatIsInvolvedInTheSameCrimePage.answerAnotherOrganisationInvolved('Yes');
            break;
        case 'Other information':
            await pages.pafOtherInformationPage.answerOtherInformation();
            break;
        case 'Do you want to report another crime by the same person or business?':
            await pages.pafDoYouWantToReportAnotherCrimeByTheSamePersonOrBusinessPage.answerAnotherCrime('Yes');
            break;
        case 'Please attach any documents which may help us investigate this crime':
            await pages.pafPleaseAttachAnyDocumentsWhichMayHelpUsInvestigateThisCrimePage.answerAttachments('3');
            break;
        case 'About You':
            await pages.pafAboutYouPage.answerHowDidYouFindOutAboutTheCrime();
            break;
        case 'Does anyone else know about the crime?':
            await pages.pafDoesAnyoneElseKnowAboutTheCrimePage.answerDoesAnyoneElseKnow();
            break;
        case 'Have you reported the crime before?':
            await pages.pafHaveYouReportedTheCrimeBeforePage.answerHaveYouReportedBefore();
            break;
        case 'How do you know this person/ these people?':
            await pages.pafHowDoYouKnowThisPersonThesePeoplePage.answerHowDoYouKnowThePerson();
            break;
        case 'Can we act on this information without putting you or others at risk?':
            await pages.pafCanWeActOnThisInformationWithoutPuttingYouOrOthersAtRiskPage.answerCanActWithoutRisk('Yes');
            break;
        case 'Please provide your details.':
            await pages.pafPleaseProvideYourDetailsPage.answerAboutYouDetails();
            break;
        case 'What is your date of birth?':
            await pages.pafWhatIsYourDateOfBirthPage.answerAboutYouDateOfBirth();
            break;
        case 'What is your nationality?':
            await pages.pafWhatIsYourNationalityPage.answerAboutYouNationality();
            break;
        case 'What is your gender?':
            await pages.pafWhatIsYourGenderPage.answerAboutYouGender('Male');
            break;
        case 'Can we contact you if required, to discuss the information you have provided?':
            await pages.pafCanWeContactYouIfRequiredToDiscussTheInformationYouHaveProvidedPage.answerAboutYouContactDetails();
            break;
        case 'Are you over 18?':
            await pages.pafAreYouOver18Page.answerAboutYouOver18('Yes');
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
            await pages.pafAreThereChildrenInvolvedAChildIsAnyoneUnder18YearsOfAgePage.answerChildrenInvolved('Yes');
            await pages.pafWhenIsTheCrimeHappeningPage.answerWhenCrimeHappens('Already happened');
            await pages.pafDoesTheCrimeInvolveAnyVehiclesTransportOrTravelPage.answerTransportInvolvement('All');
            await pages.pafCrimeTransportVehicleTypePage.answerVehicleType('Coach');
            await pages.pafWhatAreTheVehicleDetailsPage.answerVehicleDetails();
            await pages.pafWhatIsTheBoatTypePage.answerBoatType('Containership');
            await pages.pafWhatAreTheBoatDetailsPage.answerBoatDetails();
            await pages.pafWhatAreTheTrainDetailsPage.answerTrainDetails();
            await pages.pafWhatAreTheAeroplaneDetailsPage.answerAeroplaneDetails();
            await pages.pafTellUsWhichOfTheFollowingTheCrimeInvolvesPage.answerDeliveryInvolvement('Freight or cargo');
            await pages.pafDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage.answerCrimeLocation('Yes');
            await pages.pafDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage.answerAnotherCrimeLocation('Yes');
            await pages.pafThePersonPage.answerReportIndividual('Yes');
            await pages.pafPersonNamePage.answerPersonName();
            await pages.pafPersonDobPage.answerPersonDateOfBirth();
            await pages.pafPersonAgePage.answerPersonAge('35-44');
            await pages.pafPersonNationalityPage.answerPersonNationality();
            await pages.pafWhatIsThePersonsPlaceOfBirthPage.answerPersonPlaceOfBirth();
            await pages.pafPersonGenderPage.answerPersonGender('Female');
            await pages.pafPersonIdPage.answerPersonIdentification();
            await pages.pafWhereIsThePersonNowPage.answerPersonCurrentLocation('In the UK');
            await pages.pafWhatIsThePersonsAddressUKPage.answerPersonAddressUk();
            await pages.pafPersonWhatTypeOfAddressIsItPage.answerPersonAddressType('Home address');
            await pages.pafPersonContactDetailsPage.answerPersonContactDetails();
            await pages.pafDoYouKnowIfThePersonHasAJobPage.answerJobStatus('Yes');
            await pages.pafWhatTypeOfJobOrOccupationDoesThePersonHavePage.answerOccupationType();
            await pages.pafWhatHoursOfTheDayDoesThePersonWorkPage.answerWorkHours();
            await pages.pafWhatDaysDoesThePersonWorkPage.answerWorkDays();
            await pages.pafDoYouKnowWhereThePersonWorksPage.answerWorkLocationKnown('Yes');
            await pages.pafWhatIsTheNameOfTheCompanyThePersonWorksAtPage.answerEmployerCompanyName();
            await pages.pafWhatIsTheCompanysContactDetailsIfKnownPage.answerEmployerCompanyContactDetails();
            await pages.pafPersonOccupationCompanyOwnerPage.answerCompanyOwnerKnowledge('Yes');
            await pages.pafDoesThePersonStudyPage.answerStudyStatus('Yes');
            await pages.pafDoYouKnowTheCourseOrTheSubjectOfStudyPage.answerStudySubject();
            await pages.pafDoesThePersonStudyInTheUKPage.answerStudyInUk('Yes');
            await pages.pafWhatHoursOfTheDayDoesThePersonStudyPage.answerStudyHours();
            await pages.pafWhatDaysDoesThePersonStudyPage.answerStudyDays();
            await pages.pafDoYouKnowWhereInTheUKThePersonStudiesPage.answerStudyLocationKnown('Yes');
            await pages.pafWhatIsTheNameOfCollegeOrUniversityPage.answerInstitutionName();
            await pages.pafWhatIsTheInstitutionsAddressIfKnownPage.answerInstitutionAddress();
            await pages.pafWhatIsTheInstitutionsContactDetailsIfKnownPage.answerInstitutionContactDetails();
            await pages.pafInstitutionOwnerPage.answerInstitutionOwnerKnowledge('Yes');
            await pages.pafDoesThePersonOwnACarOrOtherVehiclePage.answerPersonOwnsVehicle('Yes');
            await pages.pafPersonTransportVehicleTypePage.answerPersonVehicleType('Motorbike');
            await pages.pafWhatAreTheVehiclesDetailsPage.answerPersonVehicleDetails();
            await pages.pafPleaseTellUsAnythingElseAboutThePersonYouAreReportingThatYouThinkWeShouldKnowPage.answerAdditionalPersonInformation();
            await pages.pafDoYouWantToTellUsAboutAnotherPersonWhoIsInvolvedInTheSameCrimePage.answerAnotherPersonInvolved('Yes');
            await pages.pafAdditionalPersonNamePage.answerAdditionalPersonName();
            await pages.pafAdditionalPersonDobPage.answerAdditionalPersonDateOfBirth();
            await pages.pafAdditionalPersonAgePage.answerAdditionalPersonAge('45-54');
            await pages.pafAdditionalPersonNationalityPage.answerAdditionalPersonNationality();
            await pages.pafAdditionalPersonGenderPage.answerAdditionalPersonGender('Female');
            await pages.pafAdditionalPersonIdPage.answerAdditionalPersonIdentification();
            await pages.pafTheOrganisationPage.answerReportOrganisation('Yes');
            await pages.pafWhatIsTheCompanyBusinessOrEducationProviderIfKnownPage.answerOrganisationName();
            await pages.pafWhatIsTheAddressOfTheCompanyBusinessOrEducationProviderIfKnownPage.answerOrganisationAddress();
            await pages.pafEnterTheCompanyBusinessOrEducationProvidersContactDetailsIfKnownPage.answerOrganisationContactDetails();
            await pages.pafWhatIsTheTypeOfCompanyBusinessOrEducationProviderPage.answerOrganisationType();
            await pages.pafOrganisationCompanyOwnerPage.answerOrganisationOwnerKnowledge('Yes');
            await pages.pafPleaseTellUsAnythingElseAboutTheCompanyBusinessOrEducationProviderThatYouThinkWeShouldKnowPage.answerAdditionalOrganisationInformation();
            await pages.pafDoYouWantToTellUsAboutAnotherCompanyBusinessOrEducationProviderThatIsInvolvedInTheSameCrimePage.answerAnotherOrganisationInvolved('Yes');
            await pages.pafOtherInformationPage.answerOtherInformation();
            await pages.pafDoYouWantToReportAnotherCrimeByTheSamePersonOrBusinessPage.answerAnotherCrime('Yes');
            await pages.pafPleaseAttachAnyDocumentsWhichMayHelpUsInvestigateThisCrimePage.answerAttachments('3');
            await pages.pafAboutYouPage.answerHowDidYouFindOutAboutTheCrime();
            await pages.pafDoesAnyoneElseKnowAboutTheCrimePage.answerDoesAnyoneElseKnow();
            await pages.pafHaveYouReportedTheCrimeBeforePage.answerHaveYouReportedBefore();
            await pages.pafHowDoYouKnowThisPersonThesePeoplePage.answerHowDoYouKnowThePerson();
            await pages.pafCanWeActOnThisInformationWithoutPuttingYouOrOthersAtRiskPage.answerCanActWithoutRisk('Yes');
            await pages.pafPleaseProvideYourDetailsPage.answerAboutYouDetails();
            await pages.pafWhatIsYourDateOfBirthPage.answerAboutYouDateOfBirth();
            await pages.pafWhatIsYourNationalityPage.answerAboutYouNationality();
            await pages.pafWhatIsYourGenderPage.answerAboutYouGender('Male');
            await pages.pafCanWeContactYouIfRequiredToDiscussTheInformationYouHaveProvidedPage.answerAboutYouContactDetails();
            await pages.pafAreYouOver18Page.answerAboutYouOver18('Yes');
            break;
        case 'Smuggling - Select all checkboxes (travelling person)':
            await pages.pafWhatIsTheCrimeYouAreReportingPage.answerCrimeType('Smuggling all');
            await pages.pafAreThereChildrenInvolvedAChildIsAnyoneUnder18YearsOfAgePage.answerChildrenInvolved('Yes');
            await pages.pafWhenIsTheCrimeHappeningPage.answerWhenCrimeHappens('Happening now');
            await pages.pafDoesTheCrimeInvolveAnyVehiclesTransportOrTravelPage.answerTransportInvolvement('Vehicle, Train');
            await pages.pafCrimeTransportVehicleTypePage.answerVehicleType('Unaccompanied trailer');
            await pages.pafWhatAreTheVehicleDetailsPage.answerVehicleDetails();
            await pages.pafWhatAreTheTrainDetailsPage.answerTrainDetails();
            await pages.pafTellUsWhichOfTheFollowingTheCrimeInvolvesPage.answerDeliveryInvolvement('Post');
            await pages.pafDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage.answerCrimeLocation('Yes');
            await pages.pafDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage.answerAnotherCrimeLocation('No');
            await pages.pafThePersonPage.answerReportIndividual('Yes');
            await pages.pafPersonNamePage.answerPersonName();
            await pages.pafPersonDobPage.answerPersonDateOfBirth();
            await pages.pafPersonAgePage.answerPersonAge('0-17');
            await pages.pafPersonNationalityPage.answerPersonNationality();
            await pages.pafWhatIsThePersonsPlaceOfBirthPage.answerPersonPlaceOfBirth();
            await pages.pafPersonGenderPage.answerPersonGender('Female');
            await pages.pafPersonIdPage.answerPersonIdentification();
            await pages.pafWhereIsThePersonNowPage.answerPersonCurrentLocation('Travelling to the UK');
            await pages.pafTravellingToTheUKPage.answerPersonTravellingFrom();
            await pages.pafDoYouKnowIfThePersonHasAJobPage.answerJobStatus('Yes');
            await pages.pafWhatTypeOfJobOrOccupationDoesThePersonHavePage.answerOccupationType();
            await pages.pafWhatHoursOfTheDayDoesThePersonWorkPage.answerWorkHours();
            await pages.pafWhatDaysDoesThePersonWorkPage.answerWorkDays();
            await pages.pafDoYouKnowWhereThePersonWorksPage.answerWorkLocationKnown('Yes');
            await pages.pafWhatIsTheNameOfTheCompanyThePersonWorksAtPage.answerEmployerCompanyName();
            await pages.pafWhatIsTheCompanysContactDetailsIfKnownPage.answerEmployerCompanyContactDetails();
            await pages.pafPersonOccupationCompanyOwnerPage.answerCompanyOwnerKnowledge('Yes');
            await pages.pafDoesThePersonStudyPage.answerStudyStatus('Yes');
            await pages.pafDoYouKnowTheCourseOrTheSubjectOfStudyPage.answerStudySubject();
            await pages.pafDoesThePersonStudyInTheUKPage.answerStudyInUk('Yes');
            await pages.pafWhatHoursOfTheDayDoesThePersonStudyPage.answerStudyHours();
            await pages.pafWhatDaysDoesThePersonStudyPage.answerStudyDays();
            await pages.pafDoYouKnowWhereInTheUKThePersonStudiesPage.answerStudyLocationKnown('Yes');
            await pages.pafWhatIsTheNameOfCollegeOrUniversityPage.answerInstitutionName();
            await pages.pafWhatIsTheInstitutionsAddressIfKnownPage.answerInstitutionAddress();
            await pages.pafWhatIsTheInstitutionsContactDetailsIfKnownPage.answerInstitutionContactDetails();
            await pages.pafInstitutionOwnerPage.answerInstitutionOwnerKnowledge('Yes');
            await pages.pafDoesThePersonOwnACarOrOtherVehiclePage.answerPersonOwnsVehicle('Yes');
            await pages.pafPersonTransportVehicleTypePage.answerPersonVehicleType('Motorbike');
            await pages.pafWhatAreTheVehiclesDetailsPage.answerPersonVehicleDetails();
            await pages.pafPleaseTellUsAnythingElseAboutThePersonYouAreReportingThatYouThinkWeShouldKnowPage.answerAdditionalPersonInformation();
            await pages.pafDoYouWantToTellUsAboutAnotherPersonWhoIsInvolvedInTheSameCrimePage.answerAnotherPersonInvolved('Yes');
            await pages.pafAdditionalPersonNamePage.answerAdditionalPersonName();
            await pages.pafAdditionalPersonDobPage.answerAdditionalPersonDateOfBirth();
            await pages.pafAdditionalPersonAgePage.answerAdditionalPersonAge('45-54');
            await pages.pafAdditionalPersonNationalityPage.answerAdditionalPersonNationality();
            await pages.pafAdditionalPersonGenderPage.answerAdditionalPersonGender('Male');
            await pages.pafAdditionalPersonIdPage.answerAdditionalPersonIdentification();
            await pages.pafTheOrganisationPage.answerReportOrganisation('Yes');
            await pages.pafWhatIsTheCompanyBusinessOrEducationProviderIfKnownPage.answerOrganisationName();
            await pages.pafWhatIsTheAddressOfTheCompanyBusinessOrEducationProviderIfKnownPage.answerOrganisationAddress();
            await pages.pafEnterTheCompanyBusinessOrEducationProvidersContactDetailsIfKnownPage.answerOrganisationContactDetails();
            await pages.pafWhatIsTheTypeOfCompanyBusinessOrEducationProviderPage.answerOrganisationType();
            await pages.pafOrganisationCompanyOwnerPage.answerOrganisationOwnerKnowledge('Yes');
            await pages.pafPleaseTellUsAnythingElseAboutTheCompanyBusinessOrEducationProviderThatYouThinkWeShouldKnowPage.answerAdditionalOrganisationInformation();
            await pages.pafDoYouWantToTellUsAboutAnotherCompanyBusinessOrEducationProviderThatIsInvolvedInTheSameCrimePage.answerAnotherOrganisationInvolved('Yes');
            await pages.pafOtherInformationPage.answerOtherInformation();
            await pages.pafDoYouWantToReportAnotherCrimeByTheSamePersonOrBusinessPage.answerAnotherCrime('Yes');
            await pages.pafPleaseAttachAnyDocumentsWhichMayHelpUsInvestigateThisCrimePage.answerAttachments('2');
            await pages.pafAboutYouPage.answerHowDidYouFindOutAboutTheCrime();
            await pages.pafDoesAnyoneElseKnowAboutTheCrimePage.answerDoesAnyoneElseKnow();
            await pages.pafHaveYouReportedTheCrimeBeforePage.answerHaveYouReportedBefore();
            await pages.pafHowDoYouKnowThisPersonThesePeoplePage.answerHowDoYouKnowThePerson();
            await pages.pafCanWeActOnThisInformationWithoutPuttingYouOrOthersAtRiskPage.answerCanActWithoutRisk('Yes');
            await pages.pafPleaseProvideYourDetailsPage.answerAboutYouDetails();
            await pages.pafWhatIsYourDateOfBirthPage.answerAboutYouDateOfBirth();
            await pages.pafWhatIsYourNationalityPage.answerAboutYouNationality();
            await pages.pafWhatIsYourGenderPage.answerAboutYouGender('Other');
            await pages.pafCanWeContactYouIfRequiredToDiscussTheInformationYouHaveProvidedPage.answerAboutYouContactDetails();
            await pages.pafAreYouOver18Page.answerAboutYouOver18('Yes');
            break;
        case 'Immigration crime - Select all checkboxes (no person or organisation)':
            await pages.pafWhatIsTheCrimeYouAreReportingPage.answerCrimeType('Immigration all');
            await pages.pafAreThereChildrenInvolvedAChildIsAnyoneUnder18YearsOfAgePage.answerChildrenInvolved('No');
            await pages.pafWhenIsTheCrimeHappeningPage.answerWhenCrimeHappens('Ongoing');
            await pages.pafDoesTheCrimeInvolveAnyVehiclesTransportOrTravelPage.answerTransportInvolvement('Aeroplane');
            await pages.pafWhatAreTheAeroplaneDetailsPage.answerAeroplaneDetails();
            await pages.pafTellUsWhichOfTheFollowingTheCrimeInvolvesPage.answerDeliveryInvolvement('Express mail/courier');
            await pages.pafDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage.answerCrimeLocation('No');
            await pages.pafDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage.answerAnotherCrimeLocation('N/A');
            await pages.pafThePersonPage.answerReportIndividual('No');
            await pages.pafTheOrganisationPage.answerReportOrganisation('No');
            await pages.pafOtherInformationPage.answerOtherInformation();
            await pages.pafDoYouWantToReportAnotherCrimeByTheSamePersonOrBusinessPage.answerAnotherCrime('No');
            await pages.pafPleaseAttachAnyDocumentsWhichMayHelpUsInvestigateThisCrimePage.answerAttachments('1');
            await pages.pafAboutYouPage.answerHowDidYouFindOutAboutTheCrime();
            await pages.pafDoesAnyoneElseKnowAboutTheCrimePage.answerDoesAnyoneElseKnow();
            await pages.pafHaveYouReportedTheCrimeBeforePage.answerHaveYouReportedBefore();
            await pages.pafHowDoYouKnowThisPersonThesePeoplePage.answerHowDoYouKnowThePerson();
            await pages.pafCanWeActOnThisInformationWithoutPuttingYouOrOthersAtRiskPage.answerCanActWithoutRisk('No');
            await pages.pafPleaseProvideYourDetailsPage.answerAboutYouDetails();
            await pages.pafWhatIsYourDateOfBirthPage.answerAboutYouDateOfBirth();
            await pages.pafWhatIsYourNationalityPage.answerAboutYouNationality();
            await pages.pafWhatIsYourGenderPage.answerAboutYouGender('Female');
            await pages.pafCanWeContactYouIfRequiredToDiscussTheInformationYouHaveProvidedPage.answerAboutYouContactDetails();
            await pages.pafAreYouOver18Page.answerAboutYouOver18('No');
            break;
        case 'Smuggling - Select all checkboxes (future crime, no person or organisation)':
            await pages.pafWhatIsTheCrimeYouAreReportingPage.answerCrimeType('Smuggling all');
            await pages.pafAreThereChildrenInvolvedAChildIsAnyoneUnder18YearsOfAgePage.answerChildrenInvolved('No');
            await pages.pafWhenIsTheCrimeHappeningPage.answerWhenCrimeHappens('Not yet happened');
            await pages.pafWhenWillTheCrimeHappenPage.answerWhenCrimeWillHappen('In the next 24 hours');
            await pages.pafDoesTheCrimeInvolveAnyVehiclesTransportOrTravelPage.answerTransportInvolvement('Boat, Train, Vehicle');
            await pages.pafCrimeTransportVehicleTypePage.answerVehicleType('HGV tanker');
            await pages.pafWhatAreTheVehicleDetailsPage.answerVehicleDetails();
            await pages.pafWhatIsTheBoatTypePage.answerBoatType('Dinghy');
            await pages.pafWhatAreTheBoatDetailsPage.answerBoatDetails();
            await pages.pafWhatAreTheTrainDetailsPage.answerTrainDetails();
            await pages.pafTellUsWhichOfTheFollowingTheCrimeInvolvesPage.answerDeliveryInvolvement('None of these');
            await pages.pafDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage.answerCrimeLocation('No');
            await pages.pafDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage.answerAnotherCrimeLocation('N/A');
            await pages.pafThePersonPage.answerReportIndividual('No');
            await pages.pafTheOrganisationPage.answerReportOrganisation('No');
            await pages.pafOtherInformationPage.answerOtherInformation();
            await pages.pafDoYouWantToReportAnotherCrimeByTheSamePersonOrBusinessPage.answerAnotherCrime('No');
            await pages.pafPleaseAttachAnyDocumentsWhichMayHelpUsInvestigateThisCrimePage.answerAttachments('1');
            await pages.pafAboutYouPage.answerHowDidYouFindOutAboutTheCrime();
            await pages.pafDoesAnyoneElseKnowAboutTheCrimePage.answerDoesAnyoneElseKnow();
            await pages.pafHaveYouReportedTheCrimeBeforePage.answerHaveYouReportedBefore();
            await pages.pafHowDoYouKnowThisPersonThesePeoplePage.answerHowDoYouKnowThePerson();
            await pages.pafCanWeActOnThisInformationWithoutPuttingYouOrOthersAtRiskPage.answerCanActWithoutRisk('No');
            await pages.pafPleaseProvideYourDetailsPage.answerAboutYouDetails();
            await pages.pafWhatIsYourDateOfBirthPage.answerAboutYouDateOfBirth();
            await pages.pafWhatIsYourNationalityPage.answerAboutYouNationality();
            await pages.pafWhatIsYourGenderPage.answerAboutYouGender('Prefer not to say');
            await pages.pafCanWeContactYouIfRequiredToDiscussTheInformationYouHaveProvidedPage.answerAboutYouContactDetails();
            await pages.pafAreYouOver18Page.answerAboutYouOver18('No');
            break;
        case 'Immigration crime - Illegal workers, lied on application & other immigration crimes':
            await pages.pafWhatIsTheCrimeYouAreReportingPage.answerCrimeType('Immigration Crime - Illegal workers, Lied on application, Other immigration crimes');
            await pages.pafAreThereChildrenInvolvedAChildIsAnyoneUnder18YearsOfAgePage.answerChildrenInvolved("I don't know");
            await pages.pafWhenIsTheCrimeHappeningPage.answerWhenCrimeHappens('Not yet happened');
            await pages.pafWhenWillTheCrimeHappenPage.answerWhenCrimeWillHappen('Date more than 24 hours in the future');
            await pages.pafTellUsTheTimeAndDateTheCrimeWillHappenIfYouKnowThemPage.answerCrimeDateTime();
            await pages.pafIfYouHaveAnyMoreInformationAboutWhenItIsHappeningPleaseTellUsHerePage.answerAdditionalCrimeTimeInformation();
            await pages.pafDoesTheCrimeInvolveAnyVehiclesTransportOrTravelPage.answerTransportInvolvement('Vehicle');
            await pages.pafCrimeTransportVehicleTypePage.answerVehicleType('Van (other)');
            await pages.pafWhatAreTheVehicleDetailsPage.answerVehicleDetails();
            await pages.pafTellUsWhichOfTheFollowingTheCrimeInvolvesPage.answerDeliveryInvolvement('Freight or cargo');
            await pages.pafDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage.answerCrimeLocation('Yes');
            await pages.pafDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage.answerAnotherCrimeLocation('Yes');
            await pages.pafThePersonPage.answerReportIndividual('Yes');
            await pages.pafPersonNamePage.answerPersonName();
            await pages.pafPersonDobPage.answerPersonDateOfBirth();
            await pages.pafPersonAgePage.answerPersonAge('25-34');
            await pages.pafPersonNationalityPage.answerPersonNationality();
            await pages.pafWhatIsThePersonsPlaceOfBirthPage.answerPersonPlaceOfBirth();
            await pages.pafPersonGenderPage.answerPersonGender('Other');
            await pages.pafPersonIdPage.answerPersonIdentification();
            await pages.pafWhereIsThePersonNowPage.answerPersonCurrentLocation('Outside the UK');
            await pages.pafWhatIsThePersonsAddressOutsideUKPage.answerPersonAddressOutsideUk();
            await pages.pafPersonWhatTypeOfAddressIsItOutsideUkPage.answerPersonAddressTypeOutsideUk('Relative');
            await pages.pafPersonContactDetailsOutsideUkPage.answerPersonContactDetailsOutsideUk();
            await pages.pafDoYouKnowIfThePersonHasAJobPage.answerJobStatus('Yes');
            await pages.pafWhatTypeOfJobOrOccupationDoesThePersonHavePage.answerOccupationType();
            await pages.pafWhatHoursOfTheDayDoesThePersonWorkPage.answerWorkHours();
            await pages.pafWhatDaysDoesThePersonWorkPage.answerWorkDays();
            await pages.pafDoYouKnowWhereThePersonWorksPage.answerWorkLocationKnown('Yes');
            await pages.pafWhatIsTheNameOfTheCompanyThePersonWorksAtPage.answerEmployerCompanyName();
            await pages.pafWhatIsTheCompanysContactDetailsIfKnownPage.answerEmployerCompanyContactDetails();
            await pages.pafPersonOccupationCompanyOwnerPage.answerCompanyOwnerKnowledge('Yes');
            await pages.pafDoesThePersonStudyPage.answerStudyStatus('Yes');
            await pages.pafDoYouKnowTheCourseOrTheSubjectOfStudyPage.answerStudySubject();
            await pages.pafDoesThePersonStudyInTheUKPage.answerStudyInUk('Yes');
            await pages.pafWhatHoursOfTheDayDoesThePersonStudyPage.answerStudyHours();
            await pages.pafWhatDaysDoesThePersonStudyPage.answerStudyDays();
            await pages.pafDoYouKnowWhereInTheUKThePersonStudiesPage.answerStudyLocationKnown('Yes');
            await pages.pafWhatIsTheNameOfCollegeOrUniversityPage.answerInstitutionName();
            await pages.pafWhatIsTheInstitutionsAddressIfKnownPage.answerInstitutionAddress();
            await pages.pafWhatIsTheInstitutionsContactDetailsIfKnownPage.answerInstitutionContactDetails();
            await pages.pafInstitutionOwnerPage.answerInstitutionOwnerKnowledge('Yes');
            await pages.pafDoesThePersonOwnACarOrOtherVehiclePage.answerPersonOwnsVehicle('Yes');
            await pages.pafPersonTransportVehicleTypePage.answerPersonVehicleType('Caravan');
            await pages.pafWhatAreTheVehiclesDetailsPage.answerPersonVehicleDetails();
            await pages.pafPleaseTellUsAnythingElseAboutThePersonYouAreReportingThatYouThinkWeShouldKnowPage.answerAdditionalPersonInformation();
            await pages.pafDoYouWantToTellUsAboutAnotherPersonWhoIsInvolvedInTheSameCrimePage.answerAnotherPersonInvolved('Yes');
            await pages.pafAdditionalPersonNamePage.answerAdditionalPersonName();
            await pages.pafAdditionalPersonDobPage.answerAdditionalPersonDateOfBirth();
            await pages.pafAdditionalPersonAgePage.answerAdditionalPersonAge('55-64');
            await pages.pafAdditionalPersonNationalityPage.answerAdditionalPersonNationality();
            await pages.pafAdditionalPersonGenderPage.answerAdditionalPersonGender('Other');
            await pages.pafAdditionalPersonIdPage.answerAdditionalPersonIdentification();
            await pages.pafTheOrganisationPage.answerReportOrganisation('Yes');
            await pages.pafWhatIsTheCompanyBusinessOrEducationProviderIfKnownPage.answerOrganisationName();
            await pages.pafWhatIsTheAddressOfTheCompanyBusinessOrEducationProviderIfKnownPage.answerOrganisationAddress();
            await pages.pafEnterTheCompanyBusinessOrEducationProvidersContactDetailsIfKnownPage.answerOrganisationContactDetails();
            await pages.pafWhatIsTheTypeOfCompanyBusinessOrEducationProviderPage.answerOrganisationType();
            await pages.pafOrganisationCompanyOwnerPage.answerOrganisationOwnerKnowledge('Yes');
            await pages.pafPleaseTellUsAnythingElseAboutTheCompanyBusinessOrEducationProviderThatYouThinkWeShouldKnowPage.answerAdditionalOrganisationInformation();
            await pages.pafDoYouWantToTellUsAboutAnotherCompanyBusinessOrEducationProviderThatIsInvolvedInTheSameCrimePage.answerAnotherOrganisationInvolved('Yes');
            await pages.pafOtherInformationPage.answerOtherInformation();
            await pages.pafDoYouWantToReportAnotherCrimeByTheSamePersonOrBusinessPage.answerAnotherCrime('Yes');
            await pages.pafPleaseAttachAnyDocumentsWhichMayHelpUsInvestigateThisCrimePage.answerAttachments('None');
            await pages.pafAboutYouPage.answerHowDidYouFindOutAboutTheCrime();
            await pages.pafDoesAnyoneElseKnowAboutTheCrimePage.answerDoesAnyoneElseKnow();
            await pages.pafHaveYouReportedTheCrimeBeforePage.answerHaveYouReportedBefore();
            await pages.pafHowDoYouKnowThisPersonThesePeoplePage.answerHowDoYouKnowThePerson();
            await pages.pafCanWeActOnThisInformationWithoutPuttingYouOrOthersAtRiskPage.answerCanActWithoutRisk('Yes');
            await pages.pafPleaseProvideYourDetailsPage.answerAboutYouDetails();
            await pages.pafWhatIsYourDateOfBirthPage.answerAboutYouDateOfBirth();
            await pages.pafWhatIsYourNationalityPage.answerAboutYouNationality();
            await pages.pafWhatIsYourGenderPage.answerAboutYouGender('Male');
            await pages.pafCanWeContactYouIfRequiredToDiscussTheInformationYouHaveProvidedPage.answerAboutYouContactDetails();
            await pages.pafAreYouOver18Page.answerAboutYouOver18('Yes');
            break;
        default:
            throw new Error(`Unknown PAF scenario description: ${testScenarios}`);
    }

    // await pages.pafCheckYourAnswersBeforeSubmittingYourApplicationPage.clickConfirmSubmission();
    // await pages.pafDeclarationPage.submitApplication();
});

Then('I am able to submit my answers to the Public Allegations Form', async ({ pages }) => {

    await pages.pafDeclarationPage.assertApplicationSuccessful();
});