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


When('I fill out my answers for the Public Allegations Form journey pertaining to {string}', async ({ pages }, testScenarios: string) => {
    await pages.pafReportAnImmigrationOrCustomsCrimePublicAllegationsFormPage.completepafReportAnImmigrationOrCustomsCrimePublicAllegationsFormPage();
    switch (testScenarios) {
        case 'Immigration crime - Select all checkboxes (with person details and organisation)':
            await pages.pafWhatIsTheCrimeYouAreReportingPage.completeWhatIsTheCrimeYouAreReportingPage('Immigration all');
            await pages.pafAreThereChildrenInvolvedAChildIsAnyoneUnder18YearsOfAgePage.completeAreThereChildrenInvolvedAChildIsAnyoneUnder18YearsOfAgePage(c.YES);
            await pages.pafWhenIsTheCrimeHappeningPage.completeWhenIsTheCrimeHappeningPage('Already happened', c.TEXT_VALUE);
            await pages.pafDoesTheCrimeInvolveAnyVehiclesTransportOrTravelPage.completeDoesTheCrimeInvolveAnyVehiclesTransportOrTravelPage('All');
            await pages.pafCrimeTransportVehicleTypePage.completeCrimeWhatIsTheVehicleTypePage('Coach');
            await pages.pafWhatAreTheVehicleDetailsPage.completeWhatAreTheVehicleDetailsPage(c.TEXT_VALUE);
            await pages.pafWhatIsTheBoatTypePage.completeWhatIsTheBoatTypePage('Containership');
            await pages.pafWhatAreTheBoatDetailsPage.completeWhatAreTheBoatDetailsPage(c.TEXT_VALUE, c.COUNTRY, c.DEPARTURE_TIME, c.ARRIVAL_TIME);
            await pages.pafWhatAreTheTrainDetailsPage.completeWhatAreTheTrainDetailsPage(c.TRAIN_COMPANY, c.COUNTRY, c.TEXT_VALUE, c.DEPARTURE_TIME, c.ARRIVAL_TIME);
            await pages.pafWhatAreTheAeroplaneDetailsPage.completeWhatAreTheAeroplaneDetailsPage(c.AIRLINE, c.FLIGHT_NUMBER, c.COUNTRY, c.TEXT_VALUE, c.DEPARTURE_TIME, c.ARRIVAL_TIME);
            await pages.pafTellUsWhichOfTheFollowingTheCrimeInvolvesPage.completeTellUsWhichOfTheFollowingTheCrimeInvolvesPage('Freight or cargo', c.TEXT_VALUE);
            await pages.pafDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage.completeDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage(c.YES, c.COUNTRY_UK, c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE, c.TELEPHONE);
            await pages.pafDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage.completeDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage(c.YES, c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE, c.TELEPHONE, c.COUNTRY_UK);
            await pages.pafThePersonPage.completeThePersonPage(c.YES);
            await pages.pafPersonNamePage.completeWhatIsThePersonSNamePage(c.FIRST_NAME, c.LAST_NAME, c.NICKNAME);
            await pages.pafPersonDobPage.completeWhatIsThePersonSDateOfBirthPage(c.DOB);
            await pages.pafPersonAgePage.completeWhatIsThePersonSApproximateAgePage('35-44');
            await pages.pafPersonNationalityPage.completeWhatIsThePersonNationalityPage(c.NATIONALITY);
            await pages.pafWhatIsThePersonsPlaceOfBirthPage.completeWhatIsThePersonsPlaceOfBirthPage(c.COUNTRY);
            await pages.pafPersonGenderPage.completeWhatIsThePersonGenderPage('Female');
            await pages.pafPersonIdPage.completeWhatAreThePersonFormsOfIdentificationPage(c.TEXT_VALUE);
            await pages.pafWhereIsThePersonNowPage.completeWhereIsThePersonNowPage('In the UK');
            await pages.pafWhatIsThePersonsAddressUKPage.completeWhatIsThePersonsAddressUKPage(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE);
            await pages.pafPersonWhatTypeOfAddressIsItPage.completeWhatTypeOfAddressIsItPage('Home address');
            await pages.pafPersonContactDetailsPage.completeWhatIsThePersonContactDetailsIfKnownPage(c.TELEPHONE, c.SAS_HOF_EMAIL);
            await pages.pafDoYouKnowIfThePersonHasAJobPage.completeDoYouKnowIfThePersonHasAJobPage(c.YES);
            await pages.pafWhatTypeOfJobOrOccupationDoesThePersonHavePage.completeWhatTypeOfJobOrOccupationDoesThePersonHavePage(c.OCCUPATION);
            await pages.pafWhatHoursOfTheDayDoesThePersonWorkPage.completeWhatHoursOfTheDayDoesThePersonWorkPage(c.HOURS_WORK);
            await pages.pafWhatDaysDoesThePersonWorkPage.completeWhatDaysDoesThePersonWorkPage(c.DAY_WORK);
            await pages.pafDoYouKnowWhereThePersonWorksPage.completeDoYouKnowWhereThePersonWorksPage(c.YES);
            await pages.pafWhatIsTheNameOfTheCompanyThePersonWorksAtPage.completeWhatIsTheNameOfTheCompanyThePersonWorksAtPage(c.TEXT_VALUE);
            await pages.pafWhatIsTheCompanysContactDetailsIfKnownPage.completeWhatIsTheCompanysContactDetailsIfKnownPage(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE, c.TELEPHONE);
            await pages.pafPersonOccupationCompanyOwnerPage.completeCompanyOwnerPersonPage(c.YES);
            await pages.pafDoesThePersonStudyPage.completeDoesThePersonStudyPage(c.YES);
            await pages.pafDoYouKnowTheCourseOrTheSubjectOfStudyPage.completeDoYouKnowTheCourseOrTheSubjectOfStudyPage(c.TEXT_VALUE);
            await pages.pafDoesThePersonStudyInTheUKPage.completeDoesThePersonStudyInTheUKPage(c.YES);
            await pages.pafWhatHoursOfTheDayDoesThePersonStudyPage.completeWhatHoursOfTheDayDoesThePersonStudyPage(c.HOURS_WORK);
            await pages.pafWhatDaysDoesThePersonStudyPage.completeWhatDaysDoesThePersonStudyPage(c.DAY_WORK);
            await pages.pafDoYouKnowWhereInTheUKThePersonStudiesPage.completeDoYouKnowWhereInTheUKThePersonStudiesPage(c.YES);
            await pages.pafWhatIsTheNameOfCollegeOrUniversityPage.completeWhatIsTheNameOfCollegeOrUniversityPage(c.TEXT_VALUE);
            await pages.pafWhatIsTheInstitutionsAddressIfKnownPage.completeWhatIsTheInstitutionsAddressIfKnownPage(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE);
            await pages.pafWhatIsTheInstitutionsContactDetailsIfKnownPage.completeWhatIsTheInstitutionsContactDetailsIfKnownPage(c.TELEPHONE, c.SAS_HOF_EMAIL, c.URL);
            await pages.pafInstitutionOwnerPage.completeInstitutionOwnerPage(c.YES, c.TEXT_VALUE);
            await pages.pafDoesThePersonOwnACarOrOtherVehiclePage.completeDoesThePersonOwnACarOrOtherVehiclePage(c.YES);
            await pages.pafPersonTransportVehicleTypePage.completePersonWhatIsTheVehicleTypePage('Motorbike');
            await pages.pafWhatAreTheVehiclesDetailsPage.completeWhatAreTheVehiclesDetailsPage(c.TEXT_VALUE);
            await pages.pafPleaseTellUsAnythingElseAboutThePersonYouAreReportingThatYouThinkWeShouldKnowPage.completePleaseTellUsAnythingElseAboutThePersonYouAreReportingThatYouThinkWeShouldKnowPage(c.TEXT_VALUE);
            await pages.pafDoYouWantToTellUsAboutAnotherPersonWhoIsInvolvedInTheSameCrimePage.completeDoYouWantToTellUsAboutAnotherPersonWhoIsInvolvedInTheSameCrimePage(c.YES);
            await pages.pafAdditionalPersonNamePage.completeWhatIsThePersonSNameAdditionalPage(c.FIRST_NAME, c.LAST_NAME, c.NICKNAME);
            await pages.pafAdditionalPersonDobPage.completeWhatIsThePersonSDateOfBirthAdditionalPage(c.DOB);
            await pages.pafAdditionalPersonAgePage.completeWhatIsThePersonSApproximateAgeAdditionalPage('45-54');
            await pages.pafAdditionalPersonNationalityPage.completeWhatIsThePersonNationalityAdditionalPage(c.NATIONALITY);
            await pages.pafAdditionalPersonGenderPage.completeWhatIsThePersonGenderAdditionalPage('Female');
            await pages.pafAdditionalPersonIdPage.completeWhatAreThePersonFormsOfIdentificationAdditionalPage(c.TEXT_VALUE);
            await pages.pafAdditionalPeoplePage.completeAdditionalPeoplePage();
            await pages.pafTheOrganisationPage.completeTheOrganisationPage(c.YES);
            await pages.pafWhatIsTheCompanyBusinessOrEducationProviderIfKnownPage.completeWhatIsTheCompanyBusinessOrEducationProviderIfKnownPage(c.COMPANY_NAME);
            await pages.pafWhatIsTheAddressOfTheCompanyBusinessOrEducationProviderIfKnownPage.completeWhatIsTheAddressOfTheCompanyBusinessOrEducationProviderIfKnownPage(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE);
            await pages.pafEnterTheCompanyBusinessOrEducationProvidersContactDetailsIfKnownPage.completeEnterTheCompanyBusinessOrEducationProvidersContactDetailsIfKnownPage(c.TELEPHONE, c.SAS_HOF_EMAIL, c.WEBSITE);
            await pages.pafWhatIsTheTypeOfCompanyBusinessOrEducationProviderPage.completeWhatIsTheTypeOfCompanyBusinessOrEducationProviderPage(c.ORGANISATION_TYPE);
            await pages.pafOrganisationCompanyOwnerPage.completeCompanyOwnerOrganisationPage(c.YES);
            await pages.pafPleaseTellUsAnythingElseAboutTheCompanyBusinessOrEducationProviderThatYouThinkWeShouldKnowPage.completePleaseTellUsAnythingElseAboutTheCompanyBusinessOrEducationProviderThatYouThinkWeShouldKnowPage(c.TEXT_VALUE);
            await pages.pafDoYouWantToTellUsAboutAnotherCompanyBusinessOrEducationProviderThatIsInvolvedInTheSameCrimePage.completeDoYouWantToTellUsAboutAnotherCompanyBusinessOrEducationProviderThatIsInvolvedInTheSameCrimePage(c.YES, c.TEXT_VALUE);
            await pages.pafOtherInformationPage.completeOtherInformationPage(c.TEXT_VALUE);
            await pages.pafDoYouWantToReportAnotherCrimeByTheSamePersonOrBusinessPage.completeDoYouWantToReportAnotherCrimeByTheSamePersonOrBusinessPage(c.YES, c.TEXT_VALUE);
            await pages.pafPleaseAttachAnyDocumentsWhichMayHelpUsInvestigateThisCrimePage.completePleaseAttachAnyDocumentsWhichMayHelpUsInvestigateThisCrimePage('3');
            await pages.pafAboutYouPage.completeAboutYouPage(c.TEXT_VALUE);
            await pages.pafDoesAnyoneElseKnowAboutTheCrimePage.completeDoesAnyoneElseKnowAboutTheCrimePage(c.TEXT_VALUE);
            await pages.pafHaveYouReportedTheCrimeBeforePage.completeHaveYouReportedTheCrimeBeforePage(c.TEXT_VALUE);
            await pages.pafHowDoYouKnowThisPersonThesePeoplePage.completeHowDoYouKnowThisPersonThesePeoplePage(c.TEXT_VALUE);
            await pages.pafCanWeActOnThisInformationWithoutPuttingYouOrOthersAtRiskPage.completeCanWeActOnThisInformationWithoutPuttingYouOrOthersAtRiskPage(c.YES);
            await pages.pafPleaseProvideYourDetailsPage.completePleaseProvideYourDetailsPage(c.FIRST_NAME, c.LAST_NAME);
            await pages.pafWhatIsYourDateOfBirthPage.completeWhatIsYourDateOfBirthPage(c.DOB);
            await pages.pafWhatIsYourNationalityPage.completeWhatIsYourNationalityPage(c.NATIONALITY);
            await pages.pafWhatIsYourGenderPage.completeWhatIsYourGenderPage('Male');
            await pages.pafCanWeContactYouIfRequiredToDiscussTheInformationYouHaveProvidedPage.completeCanWeContactYouIfRequiredToDiscussTheInformationYouHaveProvidedPage(c.YES);
            await pages.pafAreYouOver18Page.completeAreYouOver18Page(c.YES, c.TELEPHONE, c.TEXT_VALUE);
            break;
        case 'Smuggling - Select all checkboxes (travelling person)':
            await pages.pafWhatIsTheCrimeYouAreReportingPage.completeWhatIsTheCrimeYouAreReportingPage('Smuggling all');
            await pages.pafAreThereChildrenInvolvedAChildIsAnyoneUnder18YearsOfAgePage.completeAreThereChildrenInvolvedAChildIsAnyoneUnder18YearsOfAgePage(c.YES);
            await pages.pafWhenIsTheCrimeHappeningPage.completeWhenIsTheCrimeHappeningPage('Happening now', c.TEXT_VALUE);
            await pages.pafDoesTheCrimeInvolveAnyVehiclesTransportOrTravelPage.completeDoesTheCrimeInvolveAnyVehiclesTransportOrTravelPage('Vehicle, Train');
            await pages.pafCrimeTransportVehicleTypePage.completeCrimeWhatIsTheVehicleTypePage('Unaccompanied trailer');
            await pages.pafWhatAreTheVehicleDetailsPage.completeWhatAreTheVehicleDetailsPage(c.TEXT_VALUE);
            await pages.pafWhatAreTheTrainDetailsPage.completeWhatAreTheTrainDetailsPage(c.TRAIN_COMPANY, c.COUNTRY, c.TEXT_VALUE, c.DEPARTURE_TIME, c.ARRIVAL_TIME);
            await pages.pafTellUsWhichOfTheFollowingTheCrimeInvolvesPage.completeTellUsWhichOfTheFollowingTheCrimeInvolvesPage('Post', c.TEXT_VALUE);
            await pages.pafDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage.completeDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage(c.YES, c.COUNTRY_UK, c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE, c.TELEPHONE);
            await pages.pafDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage.completeDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage(c.NO, c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE, c.TELEPHONE, c.COUNTRY_UK);
            await pages.pafThePersonPage.completeThePersonPage(c.YES);
            await pages.pafPersonNamePage.completeWhatIsThePersonSNamePage(c.FIRST_NAME, c.LAST_NAME, c.NICKNAME);
            await pages.pafPersonDobPage.completeWhatIsThePersonSDateOfBirthPage(c.DOB);
            await pages.pafPersonAgePage.completeWhatIsThePersonSApproximateAgePage('0-17');
            await pages.pafPersonNationalityPage.completeWhatIsThePersonNationalityPage(c.NATIONALITY);
            await pages.pafWhatIsThePersonsPlaceOfBirthPage.completeWhatIsThePersonsPlaceOfBirthPage(c.COUNTRY);
            await pages.pafPersonGenderPage.completeWhatIsThePersonGenderPage('Female');
            await pages.pafPersonIdPage.completeWhatAreThePersonFormsOfIdentificationPage(c.TEXT_VALUE);
            await pages.pafWhereIsThePersonNowPage.completeWhereIsThePersonNowPage('Travelling to the UK');
            await pages.pafTravellingToTheUKPage.completeTravellingToTheUKPage(c.COUNTRY, c.TRAVEL_DETAILS);
            await pages.pafDoYouKnowIfThePersonHasAJobPage.completeDoYouKnowIfThePersonHasAJobPage(c.YES);
            await pages.pafWhatTypeOfJobOrOccupationDoesThePersonHavePage.completeWhatTypeOfJobOrOccupationDoesThePersonHavePage(c.OCCUPATION);
            await pages.pafWhatHoursOfTheDayDoesThePersonWorkPage.completeWhatHoursOfTheDayDoesThePersonWorkPage(c.HOURS_WORK);
            await pages.pafWhatDaysDoesThePersonWorkPage.completeWhatDaysDoesThePersonWorkPage(c.DAY_WORK);
            await pages.pafDoYouKnowWhereThePersonWorksPage.completeDoYouKnowWhereThePersonWorksPage(c.YES);
            await pages.pafWhatIsTheNameOfTheCompanyThePersonWorksAtPage.completeWhatIsTheNameOfTheCompanyThePersonWorksAtPage(c.TEXT_VALUE);
            await pages.pafWhatIsTheCompanysContactDetailsIfKnownPage.completeWhatIsTheCompanysContactDetailsIfKnownPage(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE, c.TELEPHONE);
            await pages.pafPersonOccupationCompanyOwnerPage.completeCompanyOwnerPersonPage(c.YES);
            await pages.pafDoesThePersonStudyPage.completeDoesThePersonStudyPage(c.YES);
            await pages.pafDoYouKnowTheCourseOrTheSubjectOfStudyPage.completeDoYouKnowTheCourseOrTheSubjectOfStudyPage(c.TEXT_VALUE);
            await pages.pafDoesThePersonStudyInTheUKPage.completeDoesThePersonStudyInTheUKPage(c.YES);
            await pages.pafWhatHoursOfTheDayDoesThePersonStudyPage.completeWhatHoursOfTheDayDoesThePersonStudyPage(c.HOURS_WORK);
            await pages.pafWhatDaysDoesThePersonStudyPage.completeWhatDaysDoesThePersonStudyPage(c.DAY_WORK);
            await pages.pafDoYouKnowWhereInTheUKThePersonStudiesPage.completeDoYouKnowWhereInTheUKThePersonStudiesPage(c.YES);
            await pages.pafWhatIsTheNameOfCollegeOrUniversityPage.completeWhatIsTheNameOfCollegeOrUniversityPage(c.TEXT_VALUE);
            await pages.pafWhatIsTheInstitutionsAddressIfKnownPage.completeWhatIsTheInstitutionsAddressIfKnownPage(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE);
            await pages.pafWhatIsTheInstitutionsContactDetailsIfKnownPage.completeWhatIsTheInstitutionsContactDetailsIfKnownPage(c.TELEPHONE, c.SAS_HOF_EMAIL, c.URL);
            await pages.pafInstitutionOwnerPage.completeInstitutionOwnerPage(c.YES, c.TEXT_VALUE);
            await pages.pafDoesThePersonOwnACarOrOtherVehiclePage.completeDoesThePersonOwnACarOrOtherVehiclePage(c.YES);
            await pages.pafPersonTransportVehicleTypePage.completePersonWhatIsTheVehicleTypePage('Motorbike');
            await pages.pafWhatAreTheVehiclesDetailsPage.completeWhatAreTheVehiclesDetailsPage(c.TEXT_VALUE);
            await pages.pafPleaseTellUsAnythingElseAboutThePersonYouAreReportingThatYouThinkWeShouldKnowPage.completePleaseTellUsAnythingElseAboutThePersonYouAreReportingThatYouThinkWeShouldKnowPage(c.TEXT_VALUE);
            await pages.pafDoYouWantToTellUsAboutAnotherPersonWhoIsInvolvedInTheSameCrimePage.completeDoYouWantToTellUsAboutAnotherPersonWhoIsInvolvedInTheSameCrimePage(c.YES);
            await pages.pafAdditionalPersonNamePage.completeWhatIsThePersonSNameAdditionalPage(c.FIRST_NAME, c.LAST_NAME, c.NICKNAME);
            await pages.pafAdditionalPersonDobPage.completeWhatIsThePersonSDateOfBirthAdditionalPage(c.DOB);
            await pages.pafAdditionalPersonAgePage.completeWhatIsThePersonSApproximateAgeAdditionalPage('45-54');
            await pages.pafAdditionalPersonNationalityPage.completeWhatIsThePersonNationalityAdditionalPage(c.NATIONALITY);
            await pages.pafAdditionalPersonGenderPage.completeWhatIsThePersonGenderAdditionalPage('Male');
            await pages.pafAdditionalPersonIdPage.completeWhatAreThePersonFormsOfIdentificationAdditionalPage(c.TEXT_VALUE);
            await pages.pafAdditionalPeoplePage.completeAdditionalPeoplePage();
            await pages.pafTheOrganisationPage.completeTheOrganisationPage(c.YES);
            await pages.pafWhatIsTheCompanyBusinessOrEducationProviderIfKnownPage.completeWhatIsTheCompanyBusinessOrEducationProviderIfKnownPage(c.COMPANY_NAME);
            await pages.pafWhatIsTheAddressOfTheCompanyBusinessOrEducationProviderIfKnownPage.completeWhatIsTheAddressOfTheCompanyBusinessOrEducationProviderIfKnownPage(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE);
            await pages.pafEnterTheCompanyBusinessOrEducationProvidersContactDetailsIfKnownPage.completeEnterTheCompanyBusinessOrEducationProvidersContactDetailsIfKnownPage(c.TELEPHONE, c.SAS_HOF_EMAIL, c.WEBSITE);
            await pages.pafWhatIsTheTypeOfCompanyBusinessOrEducationProviderPage.completeWhatIsTheTypeOfCompanyBusinessOrEducationProviderPage(c.ORGANISATION_TYPE);
            await pages.pafOrganisationCompanyOwnerPage.completeCompanyOwnerOrganisationPage(c.YES);
            await pages.pafPleaseTellUsAnythingElseAboutTheCompanyBusinessOrEducationProviderThatYouThinkWeShouldKnowPage.completePleaseTellUsAnythingElseAboutTheCompanyBusinessOrEducationProviderThatYouThinkWeShouldKnowPage(c.TEXT_VALUE);
            await pages.pafDoYouWantToTellUsAboutAnotherCompanyBusinessOrEducationProviderThatIsInvolvedInTheSameCrimePage.completeDoYouWantToTellUsAboutAnotherCompanyBusinessOrEducationProviderThatIsInvolvedInTheSameCrimePage(c.YES, c.TEXT_VALUE);
            await pages.pafOtherInformationPage.completeOtherInformationPage(c.TEXT_VALUE);
            await pages.pafDoYouWantToReportAnotherCrimeByTheSamePersonOrBusinessPage.completeDoYouWantToReportAnotherCrimeByTheSamePersonOrBusinessPage(c.YES, c.TEXT_VALUE);
            await pages.pafPleaseAttachAnyDocumentsWhichMayHelpUsInvestigateThisCrimePage.completePleaseAttachAnyDocumentsWhichMayHelpUsInvestigateThisCrimePage('2');
            await pages.pafAboutYouPage.completeAboutYouPage(c.TEXT_VALUE);
            await pages.pafDoesAnyoneElseKnowAboutTheCrimePage.completeDoesAnyoneElseKnowAboutTheCrimePage(c.TEXT_VALUE);
            await pages.pafHaveYouReportedTheCrimeBeforePage.completeHaveYouReportedTheCrimeBeforePage(c.TEXT_VALUE);
            await pages.pafHowDoYouKnowThisPersonThesePeoplePage.completeHowDoYouKnowThisPersonThesePeoplePage(c.TEXT_VALUE);
            await pages.pafCanWeActOnThisInformationWithoutPuttingYouOrOthersAtRiskPage.completeCanWeActOnThisInformationWithoutPuttingYouOrOthersAtRiskPage(c.YES);
            await pages.pafPleaseProvideYourDetailsPage.completePleaseProvideYourDetailsPage(c.FIRST_NAME, c.LAST_NAME);
            await pages.pafWhatIsYourDateOfBirthPage.completeWhatIsYourDateOfBirthPage(c.DOB);
            await pages.pafWhatIsYourNationalityPage.completeWhatIsYourNationalityPage(c.NATIONALITY);
            await pages.pafWhatIsYourGenderPage.completeWhatIsYourGenderPage('Other');
            await pages.pafCanWeContactYouIfRequiredToDiscussTheInformationYouHaveProvidedPage.completeCanWeContactYouIfRequiredToDiscussTheInformationYouHaveProvidedPage(c.YES);
            await pages.pafAreYouOver18Page.completeAreYouOver18Page(c.YES, c.TELEPHONE, c.TEXT_VALUE);
            break;
        case 'Immigration crime - Select all checkboxes (no person or organisation)':
            await pages.pafWhatIsTheCrimeYouAreReportingPage.completeWhatIsTheCrimeYouAreReportingPage('Immigration all');
            await pages.pafAreThereChildrenInvolvedAChildIsAnyoneUnder18YearsOfAgePage.completeAreThereChildrenInvolvedAChildIsAnyoneUnder18YearsOfAgePage(c.NO);
            await pages.pafWhenIsTheCrimeHappeningPage.completeWhenIsTheCrimeHappeningPage('Ongoing', c.TEXT_VALUE);
            await pages.pafDoesTheCrimeInvolveAnyVehiclesTransportOrTravelPage.completeDoesTheCrimeInvolveAnyVehiclesTransportOrTravelPage('Aeroplane');
            await pages.pafWhatAreTheAeroplaneDetailsPage.completeWhatAreTheAeroplaneDetailsPage(c.AIRLINE, c.FLIGHT_NUMBER, c.COUNTRY, c.TEXT_VALUE, c.DEPARTURE_TIME, c.ARRIVAL_TIME);
            await pages.pafTellUsWhichOfTheFollowingTheCrimeInvolvesPage.completeTellUsWhichOfTheFollowingTheCrimeInvolvesPage('Express mail/courier', c.TEXT_VALUE);
            await pages.pafDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage.completeDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage(c.NO, c.COUNTRY_UK, c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE, c.TELEPHONE);
            await pages.pafDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage.completeDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage('N/A', c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE, c.TELEPHONE, c.COUNTRY_UK);
            await pages.pafThePersonPage.completeThePersonPage(c.NO);
            await pages.pafTheOrganisationPage.completeTheOrganisationPage(c.NO);
            await pages.pafOtherInformationPage.completeOtherInformationPage(c.TEXT_VALUE);
            await pages.pafDoYouWantToReportAnotherCrimeByTheSamePersonOrBusinessPage.completeDoYouWantToReportAnotherCrimeByTheSamePersonOrBusinessPage(c.NO, c.TEXT_VALUE);
            await pages.pafPleaseAttachAnyDocumentsWhichMayHelpUsInvestigateThisCrimePage.completePleaseAttachAnyDocumentsWhichMayHelpUsInvestigateThisCrimePage('1');
            await pages.pafAboutYouPage.completeAboutYouPage(c.TEXT_VALUE);
            await pages.pafDoesAnyoneElseKnowAboutTheCrimePage.completeDoesAnyoneElseKnowAboutTheCrimePage(c.TEXT_VALUE);
            await pages.pafHaveYouReportedTheCrimeBeforePage.completeHaveYouReportedTheCrimeBeforePage(c.TEXT_VALUE);
            await pages.pafHowDoYouKnowThisPersonThesePeoplePage.completeHowDoYouKnowThisPersonThesePeoplePage(c.TEXT_VALUE);
            await pages.pafCanWeActOnThisInformationWithoutPuttingYouOrOthersAtRiskPage.completeCanWeActOnThisInformationWithoutPuttingYouOrOthersAtRiskPage(c.NO);
            await pages.pafPleaseProvideYourDetailsPage.completePleaseProvideYourDetailsPage(c.FIRST_NAME, c.LAST_NAME);
            await pages.pafWhatIsYourDateOfBirthPage.completeWhatIsYourDateOfBirthPage(c.DOB);
            await pages.pafWhatIsYourNationalityPage.completeWhatIsYourNationalityPage(c.NATIONALITY);
            await pages.pafWhatIsYourGenderPage.completeWhatIsYourGenderPage('Female');
            await pages.pafCanWeContactYouIfRequiredToDiscussTheInformationYouHaveProvidedPage.completeCanWeContactYouIfRequiredToDiscussTheInformationYouHaveProvidedPage(c.YES);
            await pages.pafAreYouOver18Page.completeAreYouOver18Page(c.NO, c.TELEPHONE, c.TEXT_VALUE);
            break;
        case 'Smuggling - Select all checkboxes (future crime, no person or organisation)':
            await pages.pafWhatIsTheCrimeYouAreReportingPage.completeWhatIsTheCrimeYouAreReportingPage('Smuggling all');
            await pages.pafAreThereChildrenInvolvedAChildIsAnyoneUnder18YearsOfAgePage.completeAreThereChildrenInvolvedAChildIsAnyoneUnder18YearsOfAgePage(c.NO);
            await pages.pafWhenIsTheCrimeHappeningPage.completeWhenIsTheCrimeHappeningPage('Not yet happened', c.TEXT_VALUE);
            await pages.pafWhenWillTheCrimeHappenPage.completeWhenWillTheCrimeHappenPage('In the next 24 hours');
            await pages.pafDoesTheCrimeInvolveAnyVehiclesTransportOrTravelPage.completeDoesTheCrimeInvolveAnyVehiclesTransportOrTravelPage('Boat, Train, Vehicle');
            await pages.pafCrimeTransportVehicleTypePage.completeCrimeWhatIsTheVehicleTypePage('HGV tanker');
            await pages.pafWhatAreTheVehicleDetailsPage.completeWhatAreTheVehicleDetailsPage(c.TEXT_VALUE);
            await pages.pafWhatIsTheBoatTypePage.completeWhatIsTheBoatTypePage('Dinghy');
            await pages.pafWhatAreTheBoatDetailsPage.completeWhatAreTheBoatDetailsPage(c.TEXT_VALUE, c.COUNTRY, c.DEPARTURE_TIME, c.ARRIVAL_TIME);
            await pages.pafWhatAreTheTrainDetailsPage.completeWhatAreTheTrainDetailsPage(c.TRAIN_COMPANY, c.COUNTRY, c.TEXT_VALUE, c.DEPARTURE_TIME, c.ARRIVAL_TIME);
            await pages.pafTellUsWhichOfTheFollowingTheCrimeInvolvesPage.completeTellUsWhichOfTheFollowingTheCrimeInvolvesPage('None of these', '');
            await pages.pafDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage.completeDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage(c.NO, c.COUNTRY_UK, c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE, c.TELEPHONE);
            await pages.pafDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage.completeDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage('N/A', c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE, c.TELEPHONE, c.COUNTRY_UK);
            await pages.pafThePersonPage.completeThePersonPage(c.NO);
            await pages.pafTheOrganisationPage.completeTheOrganisationPage(c.NO);
            await pages.pafOtherInformationPage.completeOtherInformationPage(c.TEXT_VALUE);
            await pages.pafDoYouWantToReportAnotherCrimeByTheSamePersonOrBusinessPage.completeDoYouWantToReportAnotherCrimeByTheSamePersonOrBusinessPage(c.NO, c.TEXT_VALUE);
            await pages.pafPleaseAttachAnyDocumentsWhichMayHelpUsInvestigateThisCrimePage.completePleaseAttachAnyDocumentsWhichMayHelpUsInvestigateThisCrimePage('1');
            await pages.pafAboutYouPage.completeAboutYouPage(c.TEXT_VALUE);
            await pages.pafDoesAnyoneElseKnowAboutTheCrimePage.completeDoesAnyoneElseKnowAboutTheCrimePage(c.TEXT_VALUE);
            await pages.pafHaveYouReportedTheCrimeBeforePage.completeHaveYouReportedTheCrimeBeforePage(c.TEXT_VALUE);
            await pages.pafHowDoYouKnowThisPersonThesePeoplePage.completeHowDoYouKnowThisPersonThesePeoplePage(c.TEXT_VALUE);
            await pages.pafCanWeActOnThisInformationWithoutPuttingYouOrOthersAtRiskPage.completeCanWeActOnThisInformationWithoutPuttingYouOrOthersAtRiskPage(c.NO);
            await pages.pafPleaseProvideYourDetailsPage.completePleaseProvideYourDetailsPage(c.FIRST_NAME, c.LAST_NAME);
            await pages.pafWhatIsYourDateOfBirthPage.completeWhatIsYourDateOfBirthPage(c.DOB);
            await pages.pafWhatIsYourNationalityPage.completeWhatIsYourNationalityPage(c.NATIONALITY);
            await pages.pafWhatIsYourGenderPage.completeWhatIsYourGenderPage('Prefer not to say');
            await pages.pafCanWeContactYouIfRequiredToDiscussTheInformationYouHaveProvidedPage.completeCanWeContactYouIfRequiredToDiscussTheInformationYouHaveProvidedPage(c.YES);
            await pages.pafAreYouOver18Page.completeAreYouOver18Page(c.NO, c.TELEPHONE, c.TEXT_VALUE);
            break;
        case 'Immigration crime - Illegal workers, lied on application & other immigration crimes':
            await pages.pafWhatIsTheCrimeYouAreReportingPage.completeWhatIsTheCrimeYouAreReportingPage('Immigration Crime - Illegal workers, Lied on application, Other immigration crimes');
            await pages.pafAreThereChildrenInvolvedAChildIsAnyoneUnder18YearsOfAgePage.completeAreThereChildrenInvolvedAChildIsAnyoneUnder18YearsOfAgePage("I don't know");
            await pages.pafWhenIsTheCrimeHappeningPage.completeWhenIsTheCrimeHappeningPage('Not yet happened', c.TEXT_VALUE);
            await pages.pafWhenWillTheCrimeHappenPage.completeWhenWillTheCrimeHappenPage('Date more than 24 hours in the future');
            await pages.pafTellUsTheTimeAndDateTheCrimeWillHappenIfYouKnowThemPage.completeTellUsTheTimeAndDateTheCrimeWillHappenIfYouKnowThemPage(c.FUTURE_DATE, c.TIME_HOUR, c.TIME_MINUTE);
            await pages.pafIfYouHaveAnyMoreInformationAboutWhenItIsHappeningPleaseTellUsHerePage.completeIfYouHaveAnyMoreInformationAboutWhenItIsHappeningPleaseTellUsHerePage(c.TEXT_VALUE);
            await pages.pafDoesTheCrimeInvolveAnyVehiclesTransportOrTravelPage.completeDoesTheCrimeInvolveAnyVehiclesTransportOrTravelPage('Vehicle');
            await pages.pafCrimeTransportVehicleTypePage.completeCrimeWhatIsTheVehicleTypePage('Van (other)');
            await pages.pafWhatAreTheVehicleDetailsPage.completeWhatAreTheVehicleDetailsPage(c.TEXT_VALUE);
            await pages.pafTellUsWhichOfTheFollowingTheCrimeInvolvesPage.completeTellUsWhichOfTheFollowingTheCrimeInvolvesPage('Freight or cargo', c.TEXT_VALUE);
            await pages.pafDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage.completeDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage(c.YES, c.COUNTRY_UK, c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE, c.TELEPHONE);
            await pages.pafDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage.completeDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage(c.YES, c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE, c.TELEPHONE, c.COUNTRY_UK);
            await pages.pafThePersonPage.completeThePersonPage(c.YES);
            await pages.pafPersonNamePage.completeWhatIsThePersonSNamePage(c.FIRST_NAME, c.LAST_NAME, c.NICKNAME);
            await pages.pafPersonDobPage.completeWhatIsThePersonSDateOfBirthPage(c.DOB);
            await pages.pafPersonAgePage.completeWhatIsThePersonSApproximateAgePage('25-34');
            await pages.pafPersonNationalityPage.completeWhatIsThePersonNationalityPage(c.NATIONALITY);
            await pages.pafWhatIsThePersonsPlaceOfBirthPage.completeWhatIsThePersonsPlaceOfBirthPage(c.COUNTRY);
            await pages.pafPersonGenderPage.completeWhatIsThePersonGenderPage('Other');
            await pages.pafPersonIdPage.completeWhatAreThePersonFormsOfIdentificationPage(c.TEXT_VALUE);
            await pages.pafWhereIsThePersonNowPage.completeWhereIsThePersonNowPage('Outside the UK');
            await pages.pafWhatIsThePersonsAddressOutsideUKPage.completeWhatIsThePersonsAddressOutsideUKPage(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE, c.COUNTRY);
            await pages.pafPersonWhatTypeOfAddressIsItOutsideUkPage.completeWhatTypeOfAddressIsItOutsideUkPage('Relative');
            await pages.pafPersonContactDetailsOutsideUkPage.completeWhatIsThePersonContactDetailsIfKnownUkPage(c.TELEPHONE, c.SAS_HOF_EMAIL);
            await pages.pafDoYouKnowIfThePersonHasAJobPage.completeDoYouKnowIfThePersonHasAJobPage(c.YES);
            await pages.pafWhatTypeOfJobOrOccupationDoesThePersonHavePage.completeWhatTypeOfJobOrOccupationDoesThePersonHavePage(c.OCCUPATION);
            await pages.pafWhatHoursOfTheDayDoesThePersonWorkPage.completeWhatHoursOfTheDayDoesThePersonWorkPage(c.HOURS_WORK);
            await pages.pafWhatDaysDoesThePersonWorkPage.completeWhatDaysDoesThePersonWorkPage(c.DAY_WORK);
            await pages.pafDoYouKnowWhereThePersonWorksPage.completeDoYouKnowWhereThePersonWorksPage(c.YES);
            await pages.pafWhatIsTheNameOfTheCompanyThePersonWorksAtPage.completeWhatIsTheNameOfTheCompanyThePersonWorksAtPage(c.TEXT_VALUE);
            await pages.pafWhatIsTheCompanysContactDetailsIfKnownPage.completeWhatIsTheCompanysContactDetailsIfKnownPage(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE, c.TELEPHONE);
            await pages.pafPersonOccupationCompanyOwnerPage.completeCompanyOwnerPersonPage(c.YES);
            await pages.pafDoesThePersonStudyPage.completeDoesThePersonStudyPage(c.YES);
            await pages.pafDoYouKnowTheCourseOrTheSubjectOfStudyPage.completeDoYouKnowTheCourseOrTheSubjectOfStudyPage(c.TEXT_VALUE);
            await pages.pafDoesThePersonStudyInTheUKPage.completeDoesThePersonStudyInTheUKPage(c.YES);
            await pages.pafWhatHoursOfTheDayDoesThePersonStudyPage.completeWhatHoursOfTheDayDoesThePersonStudyPage(c.HOURS_WORK);
            await pages.pafWhatDaysDoesThePersonStudyPage.completeWhatDaysDoesThePersonStudyPage(c.DAY_WORK);
            await pages.pafDoYouKnowWhereInTheUKThePersonStudiesPage.completeDoYouKnowWhereInTheUKThePersonStudiesPage(c.YES);
            await pages.pafWhatIsTheNameOfCollegeOrUniversityPage.completeWhatIsTheNameOfCollegeOrUniversityPage(c.TEXT_VALUE);
            await pages.pafWhatIsTheInstitutionsAddressIfKnownPage.completeWhatIsTheInstitutionsAddressIfKnownPage(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE);
            await pages.pafWhatIsTheInstitutionsContactDetailsIfKnownPage.completeWhatIsTheInstitutionsContactDetailsIfKnownPage(c.TELEPHONE, c.SAS_HOF_EMAIL, c.URL);
            await pages.pafInstitutionOwnerPage.completeInstitutionOwnerPage(c.YES, c.TEXT_VALUE);
            await pages.pafDoesThePersonOwnACarOrOtherVehiclePage.completeDoesThePersonOwnACarOrOtherVehiclePage(c.YES);
            await pages.pafPersonTransportVehicleTypePage.completePersonWhatIsTheVehicleTypePage('Caravan');
            await pages.pafWhatAreTheVehiclesDetailsPage.completeWhatAreTheVehiclesDetailsPage(c.TEXT_VALUE);
            await pages.pafPleaseTellUsAnythingElseAboutThePersonYouAreReportingThatYouThinkWeShouldKnowPage.completePleaseTellUsAnythingElseAboutThePersonYouAreReportingThatYouThinkWeShouldKnowPage(c.TEXT_VALUE);
            await pages.pafDoYouWantToTellUsAboutAnotherPersonWhoIsInvolvedInTheSameCrimePage.completeDoYouWantToTellUsAboutAnotherPersonWhoIsInvolvedInTheSameCrimePage(c.YES);
            await pages.pafAdditionalPersonNamePage.completeWhatIsThePersonSNameAdditionalPage(c.FIRST_NAME, c.LAST_NAME, c.NICKNAME);
            await pages.pafAdditionalPersonDobPage.completeWhatIsThePersonSDateOfBirthAdditionalPage(c.DOB);
            await pages.pafAdditionalPersonAgePage.completeWhatIsThePersonSApproximateAgeAdditionalPage('55-64');
            await pages.pafAdditionalPersonNationalityPage.completeWhatIsThePersonNationalityAdditionalPage(c.NATIONALITY);
            await pages.pafAdditionalPersonGenderPage.completeWhatIsThePersonGenderAdditionalPage('Other');
            await pages.pafAdditionalPersonIdPage.completeWhatAreThePersonFormsOfIdentificationAdditionalPage(c.TEXT_VALUE);
            await pages.pafAdditionalPeoplePage.completeAdditionalPeoplePage();
            await pages.pafTheOrganisationPage.completeTheOrganisationPage(c.YES);
            await pages.pafWhatIsTheCompanyBusinessOrEducationProviderIfKnownPage.completeWhatIsTheCompanyBusinessOrEducationProviderIfKnownPage(c.COMPANY_NAME);
            await pages.pafWhatIsTheAddressOfTheCompanyBusinessOrEducationProviderIfKnownPage.completeWhatIsTheAddressOfTheCompanyBusinessOrEducationProviderIfKnownPage(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE);
            await pages.pafEnterTheCompanyBusinessOrEducationProvidersContactDetailsIfKnownPage.completeEnterTheCompanyBusinessOrEducationProvidersContactDetailsIfKnownPage(c.TELEPHONE, c.SAS_HOF_EMAIL, c.WEBSITE);
            await pages.pafWhatIsTheTypeOfCompanyBusinessOrEducationProviderPage.completeWhatIsTheTypeOfCompanyBusinessOrEducationProviderPage(c.ORGANISATION_TYPE);
            await pages.pafOrganisationCompanyOwnerPage.completeCompanyOwnerOrganisationPage(c.YES);
            await pages.pafPleaseTellUsAnythingElseAboutTheCompanyBusinessOrEducationProviderThatYouThinkWeShouldKnowPage.completePleaseTellUsAnythingElseAboutTheCompanyBusinessOrEducationProviderThatYouThinkWeShouldKnowPage(c.TEXT_VALUE);
            await pages.pafDoYouWantToTellUsAboutAnotherCompanyBusinessOrEducationProviderThatIsInvolvedInTheSameCrimePage.completeDoYouWantToTellUsAboutAnotherCompanyBusinessOrEducationProviderThatIsInvolvedInTheSameCrimePage(c.YES, c.TEXT_VALUE);
            await pages.pafOtherInformationPage.completeOtherInformationPage(c.TEXT_VALUE);
            await pages.pafDoYouWantToReportAnotherCrimeByTheSamePersonOrBusinessPage.completeDoYouWantToReportAnotherCrimeByTheSamePersonOrBusinessPage(c.YES, c.TEXT_VALUE);
            await pages.pafPleaseAttachAnyDocumentsWhichMayHelpUsInvestigateThisCrimePage.completePleaseAttachAnyDocumentsWhichMayHelpUsInvestigateThisCrimePage('None');
            await pages.pafAboutYouPage.completeAboutYouPage(c.TEXT_VALUE);
            await pages.pafDoesAnyoneElseKnowAboutTheCrimePage.completeDoesAnyoneElseKnowAboutTheCrimePage(c.TEXT_VALUE);
            await pages.pafHaveYouReportedTheCrimeBeforePage.completeHaveYouReportedTheCrimeBeforePage(c.TEXT_VALUE);
            await pages.pafHowDoYouKnowThisPersonThesePeoplePage.completeHowDoYouKnowThisPersonThesePeoplePage(c.TEXT_VALUE);
            await pages.pafCanWeActOnThisInformationWithoutPuttingYouOrOthersAtRiskPage.completeCanWeActOnThisInformationWithoutPuttingYouOrOthersAtRiskPage(c.YES);
            await pages.pafPleaseProvideYourDetailsPage.completePleaseProvideYourDetailsPage(c.FIRST_NAME, c.LAST_NAME);
            await pages.pafWhatIsYourDateOfBirthPage.completeWhatIsYourDateOfBirthPage(c.DOB);
            await pages.pafWhatIsYourNationalityPage.completeWhatIsYourNationalityPage(c.NATIONALITY);
            await pages.pafWhatIsYourGenderPage.completeWhatIsYourGenderPage('Male');
            await pages.pafCanWeContactYouIfRequiredToDiscussTheInformationYouHaveProvidedPage.completeCanWeContactYouIfRequiredToDiscussTheInformationYouHaveProvidedPage(c.YES);
            await pages.pafAreYouOver18Page.completeAreYouOver18Page(c.YES, c.TELEPHONE, c.TEXT_VALUE);
            break;
        default:
            throw new Error(`Unknown PAF scenario description: ${testScenarios}`);
    }
    await pages.pafCheckYourAnswersBeforeSubmittingYourApplicationPage.clickConfirmSubmission();
    await pages.pafDeclarationPage.submitApplication();
});

When('I complete the Public Allegations form to Additional People page', async ({ pages }) => {
    await pages.pafReportAnImmigrationOrCustomsCrimePublicAllegationsFormPage.completepafReportAnImmigrationOrCustomsCrimePublicAllegationsFormPage();
    await pages.pafWhatIsTheCrimeYouAreReportingPage.completeWhatIsTheCrimeYouAreReportingPage('Immigration all');
    await pages.pafAreThereChildrenInvolvedAChildIsAnyoneUnder18YearsOfAgePage.completeAreThereChildrenInvolvedAChildIsAnyoneUnder18YearsOfAgePage(c.YES);
    await pages.pafWhenIsTheCrimeHappeningPage.completeWhenIsTheCrimeHappeningPage('Already happened', c.TEXT_VALUE);
    await pages.pafDoesTheCrimeInvolveAnyVehiclesTransportOrTravelPage.completeDoesTheCrimeInvolveAnyVehiclesTransportOrTravelPage('All');
    await pages.pafCrimeTransportVehicleTypePage.completeCrimeWhatIsTheVehicleTypePage('Coach');
    await pages.pafWhatAreTheVehicleDetailsPage.completeWhatAreTheVehicleDetailsPage(c.TEXT_VALUE);
    await pages.pafWhatIsTheBoatTypePage.completeWhatIsTheBoatTypePage('Containership');
    await pages.pafWhatAreTheBoatDetailsPage.completeWhatAreTheBoatDetailsPage(c.TEXT_VALUE, c.COUNTRY, c.DEPARTURE_TIME, c.ARRIVAL_TIME);
    await pages.pafWhatAreTheTrainDetailsPage.completeWhatAreTheTrainDetailsPage(c.TRAIN_COMPANY, c.COUNTRY, c.TEXT_VALUE, c.DEPARTURE_TIME, c.ARRIVAL_TIME);
    await pages.pafWhatAreTheAeroplaneDetailsPage.completeWhatAreTheAeroplaneDetailsPage(c.AIRLINE, c.FLIGHT_NUMBER, c.COUNTRY, c.TEXT_VALUE, c.DEPARTURE_TIME, c.ARRIVAL_TIME);
    await pages.pafTellUsWhichOfTheFollowingTheCrimeInvolvesPage.completeTellUsWhichOfTheFollowingTheCrimeInvolvesPage('Freight or cargo', c.TEXT_VALUE);
    await pages.pafDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage.completeDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage(c.YES, c.COUNTRY_UK, c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE, c.TELEPHONE);
    await pages.pafDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage.completeDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage(c.YES, c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE, c.TELEPHONE, c.COUNTRY_UK);
    await pages.pafThePersonPage.completeThePersonPage(c.YES);
    await pages.pafPersonNamePage.completeWhatIsThePersonSNamePage(c.FIRST_NAME, c.LAST_NAME, c.NICKNAME);
    await pages.pafPersonDobPage.completeWhatIsThePersonSDateOfBirthPage(c.DOB);
    await pages.pafPersonAgePage.completeWhatIsThePersonSApproximateAgePage('35-44');
    await pages.pafPersonNationalityPage.completeWhatIsThePersonNationalityPage(c.NATIONALITY);
    await pages.pafWhatIsThePersonsPlaceOfBirthPage.completeWhatIsThePersonsPlaceOfBirthPage(c.COUNTRY);
    await pages.pafPersonGenderPage.completeWhatIsThePersonGenderPage('Female');
    await pages.pafPersonIdPage.completeWhatAreThePersonFormsOfIdentificationPage(c.TEXT_VALUE);
    await pages.pafWhereIsThePersonNowPage.completeWhereIsThePersonNowPage('In the UK');
    await pages.pafWhatIsThePersonsAddressUKPage.completeWhatIsThePersonsAddressUKPage(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE);
    await pages.pafPersonWhatTypeOfAddressIsItPage.completeWhatTypeOfAddressIsItPage('Home address');
    await pages.pafPersonContactDetailsPage.completeWhatIsThePersonContactDetailsIfKnownPage(c.TELEPHONE, c.SAS_HOF_EMAIL);
    await pages.pafDoYouKnowIfThePersonHasAJobPage.completeDoYouKnowIfThePersonHasAJobPage(c.YES);
    await pages.pafWhatTypeOfJobOrOccupationDoesThePersonHavePage.completeWhatTypeOfJobOrOccupationDoesThePersonHavePage(c.OCCUPATION);
    await pages.pafWhatHoursOfTheDayDoesThePersonWorkPage.completeWhatHoursOfTheDayDoesThePersonWorkPage(c.HOURS_WORK);
    await pages.pafWhatDaysDoesThePersonWorkPage.completeWhatDaysDoesThePersonWorkPage(c.DAY_WORK);
    await pages.pafDoYouKnowWhereThePersonWorksPage.completeDoYouKnowWhereThePersonWorksPage(c.YES);
    await pages.pafWhatIsTheNameOfTheCompanyThePersonWorksAtPage.completeWhatIsTheNameOfTheCompanyThePersonWorksAtPage(c.TEXT_VALUE);
    await pages.pafWhatIsTheCompanysContactDetailsIfKnownPage.completeWhatIsTheCompanysContactDetailsIfKnownPage(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE, c.TELEPHONE);
    await pages.pafPersonOccupationCompanyOwnerPage.completeCompanyOwnerPersonPage(c.YES);
    await pages.pafDoesThePersonStudyPage.completeDoesThePersonStudyPage(c.YES);
    await pages.pafDoYouKnowTheCourseOrTheSubjectOfStudyPage.completeDoYouKnowTheCourseOrTheSubjectOfStudyPage(c.TEXT_VALUE);
    await pages.pafDoesThePersonStudyInTheUKPage.completeDoesThePersonStudyInTheUKPage(c.YES);
    await pages.pafWhatHoursOfTheDayDoesThePersonStudyPage.completeWhatHoursOfTheDayDoesThePersonStudyPage(c.HOURS_WORK);
    await pages.pafWhatDaysDoesThePersonStudyPage.completeWhatDaysDoesThePersonStudyPage(c.DAY_WORK);
    await pages.pafDoYouKnowWhereInTheUKThePersonStudiesPage.completeDoYouKnowWhereInTheUKThePersonStudiesPage(c.YES);
    await pages.pafWhatIsTheNameOfCollegeOrUniversityPage.completeWhatIsTheNameOfCollegeOrUniversityPage(c.TEXT_VALUE);
    await pages.pafWhatIsTheInstitutionsAddressIfKnownPage.completeWhatIsTheInstitutionsAddressIfKnownPage(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE);
    await pages.pafWhatIsTheInstitutionsContactDetailsIfKnownPage.completeWhatIsTheInstitutionsContactDetailsIfKnownPage(c.TELEPHONE, c.SAS_HOF_EMAIL, c.URL);
    await pages.pafInstitutionOwnerPage.completeInstitutionOwnerPage(c.YES, c.TEXT_VALUE);
    await pages.pafDoesThePersonOwnACarOrOtherVehiclePage.completeDoesThePersonOwnACarOrOtherVehiclePage(c.YES);
    await pages.pafPersonTransportVehicleTypePage.completePersonWhatIsTheVehicleTypePage('Motorbike');
    await pages.pafWhatAreTheVehiclesDetailsPage.completeWhatAreTheVehiclesDetailsPage(c.TEXT_VALUE);
    await pages.pafPleaseTellUsAnythingElseAboutThePersonYouAreReportingThatYouThinkWeShouldKnowPage.completePleaseTellUsAnythingElseAboutThePersonYouAreReportingThatYouThinkWeShouldKnowPage(c.TEXT_VALUE);
    await pages.pafDoYouWantToTellUsAboutAnotherPersonWhoIsInvolvedInTheSameCrimePage.completeDoYouWantToTellUsAboutAnotherPersonWhoIsInvolvedInTheSameCrimePage(c.YES);
    await pages.pafAdditionalPersonNamePage.completeWhatIsThePersonSNameAdditionalPage(c.FIRST_NAME, c.LAST_NAME, c.NICKNAME);
    await pages.pafAdditionalPersonDobPage.completeWhatIsThePersonSDateOfBirthAdditionalPage(c.DOB);
    await pages.pafAdditionalPersonAgePage.completeWhatIsThePersonSApproximateAgeAdditionalPage('45-54');
    await pages.pafAdditionalPersonNationalityPage.completeWhatIsThePersonNationalityAdditionalPage(c.NATIONALITY);
    await pages.pafAdditionalPersonGenderPage.completeWhatIsThePersonGenderAdditionalPage('Female');
    await pages.pafAdditionalPersonIdPage.completeWhatAreThePersonFormsOfIdentificationAdditionalPage(c.TEXT_VALUE);
    // await pages.pafAdditionalPeoplePage.completeAdditionalPeoplePage();
});

Then('link text {string} is displayed and is associated to url {string}', async ({ pages }, linkText: string, expectedUrl: string) => {
    const isVisible = await pages.pafReportAnImmigrationOrCustomsCrimePublicAllegationsFormPage.linkTextIsDisplayed(linkText);
    const actualUrl = await pages.pafReportAnImmigrationOrCustomsCrimePublicAllegationsFormPage.getUrlForLinkText(linkText);
    expect(isVisible).toBe(true);
    expect(actualUrl).toMatch(expectedUrl);
});

Then('I am navigated to {string} page', async ({ pages }, expectedPageHeaderText: string) => {
    const actualPageHeaderTextLocator = pages.pafDeclarationPage.headerText;
    await expect(actualPageHeaderTextLocator).toHaveText(expectedPageHeaderText);
});

Then('I should see {string}, {string} options for the additional people page', async ({ pages }, changeLink: string, deleteLink: string) => {
    const changeOption = await pages.pafAdditionalPeoplePage.linkTextIsDisplayed(changeLink);
    const deleteOption = await pages.pafAdditionalPeoplePage.linkTextIsDisplayed(deleteLink);
    expect(changeOption).toBe(true);
    expect(deleteOption).toBe(true);
});

Then('I should see the {string} button for adding additional person\'s details', async ({ pages }, addAnotherPerson: string) => {
    const isVisible = await pages.pafAdditionalPeoplePage.linkTextIsDisplayed(addAnotherPerson);
    expect(isVisible).toBe(true);
});


Then('I should see {string} on the Additional People page', async ({ pages }, expectedHeaderText: string) => {
    let headerText: string;
    switch (expectedHeaderText) {
        case 'Person 1':
            headerText = await pages.pafAdditionalPeoplePage.getTableHeaderText(0);
            break;
        case 'Person 2':
            headerText = await pages.pafAdditionalPeoplePage.getTableHeaderText(1);
            break;
        default:
            throw new Error(`Unknown person: ${expectedHeaderText}`);
    }
    expect(headerText).toEqual(expectedHeaderText);
});

When('I choose to add another person by selecting the Add another person link', async ({ pages }) => {
    await pages.pafAdditionalPeoplePage.selectAddtionalPerson();
});

When('I complete the add another person process by filling out all required pages', async ({ pages }) => {
    await pages.pafAdditionalPersonNamePage.completeWhatIsThePersonSNameAdditionalPage(c.FIRST_NAME, c.LAST_NAME, c.NICKNAME);
    await pages.pafAdditionalPersonDobPage.completeWhatIsThePersonSDateOfBirthAdditionalPage(c.DOB);
    await pages.pafAdditionalPersonAgePage.completeWhatIsThePersonSApproximateAgeAdditionalPage('45-54');
    await pages.pafAdditionalPersonNationalityPage.completeWhatIsThePersonNationalityAdditionalPage(c.NATIONALITY);
    await pages.pafAdditionalPersonGenderPage.completeWhatIsThePersonGenderAdditionalPage('Female');
    await pages.pafAdditionalPersonIdPage.completeWhatAreThePersonFormsOfIdentificationAdditionalPage(c.TEXT_VALUE);
});

/// ********************************************************  Start of Accessibility ********************************************************

Then('the {string} page should have no accessibility violations', async ({ pages }, arg: string) => {
    await pages.basePage.assertAccessibility();
});

When('I choose to complete {string} page', async ({ pages, page }, pageName: string) => {
    const addPersonPath = page.url().includes('/add-person');
    switch (pageName) {
        case 'Report an immigration or customs crime':
            await pages.pafReportAnImmigrationOrCustomsCrimePublicAllegationsFormPage.completepafReportAnImmigrationOrCustomsCrimePublicAllegationsFormPage();
            break;
        case 'What is the crime you are reporting?':
            await pages.pafWhatIsTheCrimeYouAreReportingPage.completeWhatIsTheCrimeYouAreReportingPage('Immigration all');
            break;
        case 'Are there children involved? (A child is anyone under 18 years of age)':
            await pages.pafAreThereChildrenInvolvedAChildIsAnyoneUnder18YearsOfAgePage.completeAreThereChildrenInvolvedAChildIsAnyoneUnder18YearsOfAgePage(c.YES);
            break;
        case 'When is the crime happening?':
            await pages.pafWhenIsTheCrimeHappeningPage.completeWhenIsTheCrimeHappeningPage('Already happened', c.TEXT_VALUE);
            break;
        case 'Does the crime involve any vehicles, transport or travel?':
            await pages.pafDoesTheCrimeInvolveAnyVehiclesTransportOrTravelPage.completeDoesTheCrimeInvolveAnyVehiclesTransportOrTravelPage('All');
            break;
        case 'What is the vehicle type?':
            if (page.url().includes('/crime-transport-vehicle-type')) {
                await pages.pafCrimeTransportVehicleTypePage.completeCrimeWhatIsTheVehicleTypePage('Coach');
            } else {
                await pages.pafPersonTransportVehicleTypePage.completePersonWhatIsTheVehicleTypePage('Motorbike');
            }
            break;
        case 'What are the vehicle details?':
            await pages.pafWhatAreTheVehicleDetailsPage.completeWhatAreTheVehicleDetailsPage(c.TEXT_VALUE);
            break;
        case 'What is the boat type?':
            await pages.pafWhatIsTheBoatTypePage.completeWhatIsTheBoatTypePage('Containership');
            break;
        case 'What are the boat details?':
            await pages.pafWhatAreTheBoatDetailsPage.completeWhatAreTheBoatDetailsPage(c.TEXT_VALUE, c.COUNTRY, c.DEPARTURE_TIME, c.ARRIVAL_TIME);
            break;
        case 'What are the train details?':
            await pages.pafWhatAreTheTrainDetailsPage.completeWhatAreTheTrainDetailsPage(c.TRAIN_COMPANY, c.COUNTRY, c.TEXT_VALUE, c.DEPARTURE_TIME, c.ARRIVAL_TIME);
            break;
        case 'What are the aeroplane details?':
            await pages.pafWhatAreTheAeroplaneDetailsPage.completeWhatAreTheAeroplaneDetailsPage(c.AIRLINE, c.FLIGHT_NUMBER, c.COUNTRY, c.TEXT_VALUE, c.DEPARTURE_TIME, c.ARRIVAL_TIME);
            break;
        case 'Tell us which of the following the crime involves:':
            await pages.pafTellUsWhichOfTheFollowingTheCrimeInvolvesPage.completeTellUsWhichOfTheFollowingTheCrimeInvolvesPage('Freight or cargo', c.TEXT_VALUE);
            break;
        case 'Do you know where the crime takes place, took place or will take place?':
            await pages.pafDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage.completeDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage(c.YES, c.COUNTRY_UK, c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE, c.TELEPHONE);
            break;
        case 'Do you want to tell us about another location where the crime is taking place?':
            await pages.pafDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage.completeDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage(c.YES, c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE, c.TELEPHONE, c.COUNTRY_UK);
            break;
        case 'The Person':
            await pages.pafThePersonPage.completeThePersonPage(c.YES);
            break;
        case "What is the person's name?":
            if (addPersonPath) {
                await pages.pafAdditionalPersonNamePage.completeWhatIsThePersonSNameAdditionalPage(c.FIRST_NAME, c.LAST_NAME, c.NICKNAME);
            } else {
                await pages.pafPersonNamePage.completeWhatIsThePersonSNamePage(c.FIRST_NAME, c.LAST_NAME, c.NICKNAME);
            }
            break;
        case "What is the person's date of birth?":
            if (addPersonPath) {
                await pages.pafAdditionalPersonDobPage.completeWhatIsThePersonSDateOfBirthAdditionalPage(c.DOB);
            } else {
                await pages.pafPersonDobPage.completeWhatIsThePersonSDateOfBirthPage(c.DOB);
            }
            break;
        case "What is the person's approximate age?":
            if (addPersonPath) {
                await pages.pafAdditionalPersonAgePage.completeWhatIsThePersonSApproximateAgeAdditionalPage('45-54');
            } else {
                await pages.pafPersonAgePage.completeWhatIsThePersonSApproximateAgePage('35-44');
            }
            break;
        case "What is the person's nationality?":
            if (addPersonPath) {
                await pages.pafAdditionalPersonNationalityPage.completeWhatIsThePersonNationalityAdditionalPage(c.NATIONALITY);
            } else {
                await pages.pafPersonNationalityPage.completeWhatIsThePersonNationalityPage(c.NATIONALITY);
            }
            break;
        case "What is the person's place of birth?":
            await pages.pafWhatIsThePersonsPlaceOfBirthPage.completeWhatIsThePersonsPlaceOfBirthPage(c.COUNTRY);
            break;
        case "What is the person's gender?":
            if (addPersonPath) {
                await pages.pafAdditionalPersonGenderPage.completeWhatIsThePersonGenderAdditionalPage('Female');
            } else {
                await pages.pafPersonGenderPage.completeWhatIsThePersonGenderPage('Female');
            }
            break;
        case "What are the person's forms of identification?":
            if (addPersonPath) {
                await pages.pafAdditionalPersonIdPage.completeWhatAreThePersonFormsOfIdentificationAdditionalPage(c.TEXT_VALUE);
            } else {
                await pages.pafPersonIdPage.completeWhatAreThePersonFormsOfIdentificationPage(c.TEXT_VALUE);
            }
            break;
        case 'Additional People':
            await pages.pafAdditionalPeoplePage.completeAdditionalPeoplePage();
            break;
        case 'Where is the person now?':
            await pages.pafWhereIsThePersonNowPage.completeWhereIsThePersonNowPage('In the UK');
            break;
        case "What is the person's address (UK)?":
            await pages.pafWhatIsThePersonsAddressUKPage.completeWhatIsThePersonsAddressUKPage(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE);
            break;
        case 'What type of address is it?':
            await pages.pafPersonWhatTypeOfAddressIsItPage.completeWhatTypeOfAddressIsItPage('Home address');
            break;
        case "What is the person's contact details (if known)":
            await pages.pafPersonContactDetailsPage.completeWhatIsThePersonContactDetailsIfKnownPage(c.TELEPHONE, c.SAS_HOF_EMAIL);
            break;
        case 'Do you know if the person has a job?':
            await pages.pafDoYouKnowIfThePersonHasAJobPage.completeDoYouKnowIfThePersonHasAJobPage(c.YES);
            break;
        case 'What type of job or occupation does the person have?':
            await pages.pafWhatTypeOfJobOrOccupationDoesThePersonHavePage.completeWhatTypeOfJobOrOccupationDoesThePersonHavePage(c.OCCUPATION);
            break;
        case 'What hours of the day does the person work?':
            await pages.pafWhatHoursOfTheDayDoesThePersonWorkPage.completeWhatHoursOfTheDayDoesThePersonWorkPage(c.HOURS_WORK);
            break;
        case 'What days does the person work?':
            await pages.pafWhatDaysDoesThePersonWorkPage.completeWhatDaysDoesThePersonWorkPage(c.DAY_WORK);
            break;
        case 'Do you know where the person works?':
            await pages.pafDoYouKnowWhereThePersonWorksPage.completeDoYouKnowWhereThePersonWorksPage(c.YES);
            break;
        case 'What is the name of the company the person works at?':
            await pages.pafWhatIsTheNameOfTheCompanyThePersonWorksAtPage.completeWhatIsTheNameOfTheCompanyThePersonWorksAtPage(c.TEXT_VALUE);
            break;
        case "What is the company's contact details (if known)?":
            await pages.pafWhatIsTheCompanysContactDetailsIfKnownPage.completeWhatIsTheCompanysContactDetailsIfKnownPage(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE, c.TELEPHONE);
            break;
        case 'Company Owner':
            await pages.pafPersonOccupationCompanyOwnerPage.completeCompanyOwnerPersonPage(c.YES);
            break;
        case 'Does the person study?':
            await pages.pafDoesThePersonStudyPage.completeDoesThePersonStudyPage(c.YES);
            break;
        case 'Do you know the course or the subject of study?':
            await pages.pafDoYouKnowTheCourseOrTheSubjectOfStudyPage.completeDoYouKnowTheCourseOrTheSubjectOfStudyPage(c.TEXT_VALUE);
            break;
        case 'Does the person study in the UK?':
            await pages.pafDoesThePersonStudyInTheUKPage.completeDoesThePersonStudyInTheUKPage(c.YES);
            break;
        case 'What hours of the day does the person study?':
            await pages.pafWhatHoursOfTheDayDoesThePersonStudyPage.completeWhatHoursOfTheDayDoesThePersonStudyPage(c.HOURS_WORK);
            break;
        case 'What days does the person study?':
            await pages.pafWhatDaysDoesThePersonStudyPage.completeWhatDaysDoesThePersonStudyPage(c.DAY_WORK);
            break;
        case 'Do you know where in the UK the person studies?':
            await pages.pafDoYouKnowWhereInTheUKThePersonStudiesPage.completeDoYouKnowWhereInTheUKThePersonStudiesPage(c.YES);
            break;
        case 'What is the name of college or university?':
            await pages.pafWhatIsTheNameOfCollegeOrUniversityPage.completeWhatIsTheNameOfCollegeOrUniversityPage(c.TEXT_VALUE);
            break;
        case "What is the institution's address (if known)?":
            await pages.pafWhatIsTheInstitutionsAddressIfKnownPage.completeWhatIsTheInstitutionsAddressIfKnownPage(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE,);
            break;
        case "What is the institution's contact details (if known)?":
            await pages.pafWhatIsTheInstitutionsContactDetailsIfKnownPage.completeWhatIsTheInstitutionsContactDetailsIfKnownPage(c.TELEPHONE, c.SAS_HOF_EMAIL, c.URL);
            break;
        case 'Institution Owner':
            await pages.pafInstitutionOwnerPage.completeInstitutionOwnerPage(c.YES, c.TEXT_VALUE);
            break;
        case 'Does the person own a car or other vehicle?':
            await pages.pafDoesThePersonOwnACarOrOtherVehiclePage.completeDoesThePersonOwnACarOrOtherVehiclePage(c.YES);
            break;
        case "What are the vehicle's details?":
            await pages.pafWhatAreTheVehiclesDetailsPage.completeWhatAreTheVehiclesDetailsPage(c.TEXT_VALUE);
            break;
        case 'Please tell us anything else about the person you are reporting that you think we should know':
            await pages.pafPleaseTellUsAnythingElseAboutThePersonYouAreReportingThatYouThinkWeShouldKnowPage.completePleaseTellUsAnythingElseAboutThePersonYouAreReportingThatYouThinkWeShouldKnowPage(c.TEXT_VALUE);
            break;
        case 'Do you want to tell us about another person who is involved in the same crime?':
            await pages.pafDoYouWantToTellUsAboutAnotherPersonWhoIsInvolvedInTheSameCrimePage.completeDoYouWantToTellUsAboutAnotherPersonWhoIsInvolvedInTheSameCrimePage(c.YES);
            break;
        case 'The Organisation':
            await pages.pafTheOrganisationPage.completeTheOrganisationPage(c.YES);
            break;
        case 'What is the company, business or education provider (if known)?':
            await pages.pafWhatIsTheCompanyBusinessOrEducationProviderIfKnownPage.completeWhatIsTheCompanyBusinessOrEducationProviderIfKnownPage(c.COMPANY_NAME);
            break;
        case 'What is the address of the company, business or education provider (if known)?':
            await pages.pafWhatIsTheAddressOfTheCompanyBusinessOrEducationProviderIfKnownPage.completeWhatIsTheAddressOfTheCompanyBusinessOrEducationProviderIfKnownPage(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.COUNTY, c.POSTCODE);
            break;
        case "Enter the company, business or education provider's contact details (if known)":
            await pages.pafEnterTheCompanyBusinessOrEducationProvidersContactDetailsIfKnownPage.completeEnterTheCompanyBusinessOrEducationProvidersContactDetailsIfKnownPage(c.TELEPHONE, c.SAS_HOF_EMAIL, c.WEBSITE);
            break;
        case 'What is the type of company, business or education provider?':
            await pages.pafWhatIsTheTypeOfCompanyBusinessOrEducationProviderPage.completeWhatIsTheTypeOfCompanyBusinessOrEducationProviderPage(c.ORGANISATION_TYPE);
            break;
        case 'Company owner':
            await pages.pafOrganisationCompanyOwnerPage.completeCompanyOwnerOrganisationPage(c.YES);
            break;
        case 'Please tell us anything else about the company, business or education provider that you think we should know':
            await pages.pafPleaseTellUsAnythingElseAboutTheCompanyBusinessOrEducationProviderThatYouThinkWeShouldKnowPage.completePleaseTellUsAnythingElseAboutTheCompanyBusinessOrEducationProviderThatYouThinkWeShouldKnowPage(c.TEXT_VALUE);
            break;
        case 'Do you want to tell us about another company, business or education provider that is involved in the same crime?':
            await pages.pafDoYouWantToTellUsAboutAnotherCompanyBusinessOrEducationProviderThatIsInvolvedInTheSameCrimePage.completeDoYouWantToTellUsAboutAnotherCompanyBusinessOrEducationProviderThatIsInvolvedInTheSameCrimePage(c.YES, c.TEXT_VALUE);
            break;
        case 'Other information':
            await pages.pafOtherInformationPage.completeOtherInformationPage(c.TEXT_VALUE);
            break;
        case 'Do you want to report another crime by the same person or business?':
            await pages.pafDoYouWantToReportAnotherCrimeByTheSamePersonOrBusinessPage.completeDoYouWantToReportAnotherCrimeByTheSamePersonOrBusinessPage(c.YES, c.TEXT_VALUE);
            break;
        case 'Please attach any documents which may help us investigate this crime':
            await pages.pafPleaseAttachAnyDocumentsWhichMayHelpUsInvestigateThisCrimePage.completePleaseAttachAnyDocumentsWhichMayHelpUsInvestigateThisCrimePage('3');
            break;
        case 'About You':
            await pages.pafAboutYouPage.completeAboutYouPage(c.TEXT_VALUE);
            break;
        case 'Does anyone else know about the crime?':
            await pages.pafDoesAnyoneElseKnowAboutTheCrimePage.completeDoesAnyoneElseKnowAboutTheCrimePage(c.TEXT_VALUE);
            break;
        case 'Have you reported the crime before?':
            await pages.pafHaveYouReportedTheCrimeBeforePage.completeHaveYouReportedTheCrimeBeforePage(c.TEXT_VALUE);
            break;
        case 'How do you know this person/ these people?':
            await pages.pafHowDoYouKnowThisPersonThesePeoplePage.completeHowDoYouKnowThisPersonThesePeoplePage(c.TEXT_VALUE);
            break;
        case 'Can we act on this information without putting you or others at risk?':
            await pages.pafCanWeActOnThisInformationWithoutPuttingYouOrOthersAtRiskPage.completeCanWeActOnThisInformationWithoutPuttingYouOrOthersAtRiskPage(c.YES);
            break;
        case 'Please provide your details.':
            await pages.pafPleaseProvideYourDetailsPage.completePleaseProvideYourDetailsPage(c.FIRST_NAME, c.LAST_NAME);
            break;
        case 'What is your date of birth?':
            await pages.pafWhatIsYourDateOfBirthPage.completeWhatIsYourDateOfBirthPage(c.DOB);
            break;
        case 'What is your nationality?':
            await pages.pafWhatIsYourNationalityPage.completeWhatIsYourNationalityPage(c.NATIONALITY);
            break;
        case 'What is your gender?':
            await pages.pafWhatIsYourGenderPage.completeWhatIsYourGenderPage('Male');
            break;
        case 'Can we contact you if required, to discuss the information you have provided?':
            await pages.pafCanWeContactYouIfRequiredToDiscussTheInformationYouHaveProvidedPage.completeCanWeContactYouIfRequiredToDiscussTheInformationYouHaveProvidedPage(c.YES);
            break;
        case 'Are you over 18?':
            await pages.pafAreYouOver18Page.completeAreYouOver18Page(c.YES, c.TELEPHONE, c.TEXT_VALUE);
            break;
        default:
            throw new Error(`Unknown PAF scenario description: ${pageName}`);
    }
});

/// ******************************************************** End ********************************************************