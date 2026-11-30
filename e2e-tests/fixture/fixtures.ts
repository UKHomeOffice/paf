import { test as base } from 'playwright-bdd';
import { basePage } from '../pages/base-page';
import { pafAreYouOver18Page } from '../pages/paf-are-you-over-18-page';
import { pafCanWeActOnThisInformationWithoutPuttingYouOrOthersAtRiskPage } from '../pages/paf-can-we-act-on-this-information-without-putting-you-or-others-at-risk-page';
import { pafCanWeContactYouIfRequiredToDiscussTheInformationYouHaveProvidedPage } from '../pages/paf-can-we-contact-you-if-required-to-discuss-the-information-you-have-provided-page';
import { pafPleaseProvideYourDetailsPage } from '../pages/paf-please-provide-your-details-page';
import { pafWhatIsYourDateOfBirthPage } from '../pages/paf-what-is-your-date-of-birth-page';
import { pafDoesAnyoneElseKnowAboutTheCrimePage } from '../pages/paf-does-anyone-else-know-about-the-crime-page';
import { pafWhatIsYourGenderPage } from '../pages/paf-what-is-your-gender-page';
import { pafHaveYouReportedTheCrimeBeforePage } from '../pages/paf-have-you-reported-the-crime-before-page';
import { pafHowDoYouKnowThisPersonThesePeoplePage } from '../pages/paf-how-do-you-know-this-person-these-people-page';
import { pafWhatIsYourNationalityPage } from '../pages/paf-what-is-your-nationality-page';
import { pafAboutYouPage } from '../pages/paf-about-you-page';
import { pafWhatIsThePersonSApproximateAgeAdditionalPage } from '../pages/paf-what-is-the-person-s-approximate-age-additional-page';
import { pafAdditionalPeoplePage } from '../pages/paf-additional-people-page';
import { pafWhatIsThePersonSDateOfBirthAdditionalPage } from '../pages/paf-what-is-the-person-s-date-of-birth-additional-page';
import { pafWhatIsThePersonGenderAdditionalPage } from '../pages/paf-what-is-the-person-gender-additional-page';
import { pafWhatAreThePersonFormsOfIdentificationAdditionalPage } from '../pages/paf-what-are-the-person-forms-of-identification-additional-page';
import { pafWhatIsThePersonSNameAdditionalPage } from '../pages/paf-what-is-the-person-s-name-additional-page';
import { pafWhatIsThePersonNationalityAdditionalPage } from '../pages/paf-what-is-the-person-nationality-additional-page';
import { pafCheckYourAnswersBeforeSubmittingYourApplicationPage } from '../pages/paf-check-your-answers-before-submitting-your-application-page';
import { pafDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage } from '../pages/paf-do-you-want-to-tell-us-about-another-location-where-the-crime-is-taking-place-page';
import { pafAreThereChildrenInvolvedAChildIsAnyoneUnder18YearsOfAgePage } from '../pages/paf-are-there-children-involved-a-child-is-anyone-under-18-years-of-age-page';
import { pafTellUsTheTimeAndDateTheCrimeWillHappenIfYouKnowThemPage } from '../pages/paf-tell-us-the-time-and-date-the-crime-will-happen-if-you-know-them-page';
import { pafTellUsWhichOfTheFollowingTheCrimeInvolvesPage } from '../pages/paf-tell-us-which-of-the-following-the-crime-involves-page';
import { pafDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage } from '../pages/paf-do-you-know-where-the-crime-takes-place-took-place-or-will-take-place-page';
import { pafIfYouHaveAnyMoreInformationAboutWhenItIsHappeningPleaseTellUsHerePage } from '../pages/paf-if-you-have-any-more-information-about-when-it-is-happening-please-tell-us-here-page';
import { pafWhatAreTheAeroplaneDetailsPage } from '../pages/paf-what-are-the-aeroplane-details-page';
import { pafWhatAreTheBoatDetailsPage } from '../pages/paf-what-are-the-boat-details-page';
import { pafWhatIsTheBoatTypePage } from '../pages/paf-what-is-the-boat-type-page';
import { pafDoesTheCrimeInvolveAnyVehiclesTransportOrTravelPage } from '../pages/paf-does-the-crime-involve-any-vehicles-transport-or-travel-page';
import { pafWhatAreTheTrainDetailsPage } from '../pages/paf-what-are-the-train-details-page';
import { pafWhatAreTheVehicleDetailsPage } from '../pages/paf-what-are-the-vehicle-details-page';
import { pafCrimeWhatIsTheVehicleTypePage } from '../pages/paf-crime-what-is-the-vehicle-type-page';
import { pafWhatIsTheCrimeYouAreReportingPage } from '../pages/paf-what-is-the-crime-you-are-reporting-page';
import { pafWhenIsTheCrimeHappeningPage } from '../pages/paf-when-is-the-crime-happening-page';
import { pafWhenWillTheCrimeHappenPage } from '../pages/paf-when-will-the-crime-happen-page';
import { pafDeclarationPage } from '../pages/paf-declaration-page';
import { pafReportAnImmigrationOrCustomsCrimePublicAllegationsFormPage } from '../pages/paf-report-an-immigration-or-customs-crime-public-allegations-form-page';
import { pafWhatIsTheAddressOfTheCompanyBusinessOrEducationProviderIfKnownPage } from '../pages/paf-what-is-the-address-of-the-company-business-or-education-provider-if-known-page';
import { pafDoYouWantToTellUsAboutAnotherCompanyBusinessOrEducationProviderThatIsInvolvedInTheSameCrimePage } from '../pages/paf-do-you-want-to-tell-us-about-another-company-business-or-education-provider-that-is-involved-in-the-same-crime-page';
import { pafEnterTheCompanyBusinessOrEducationProvidersContactDetailsIfKnownPage } from '../pages/paf-enter-the-company-business-or-education-providers-contact-details-if-known-page';
import { pafWhatIsTheCompanyBusinessOrEducationProviderIfKnownPage } from '../pages/paf-what-is-the-company-business-or-education-provider-if-known-page';
import { pafPleaseTellUsAnythingElseAboutTheCompanyBusinessOrEducationProviderThatYouThinkWeShouldKnowPage } from '../pages/paf-please-tell-us-anything-else-about-the-company-business-or-education-provider-that-you-think-we-should-know-page';
import { pafCompanyOwnerOrganisationPage } from '../pages/paf-company-owner-organisation-page';
import { pafWhatIsTheTypeOfCompanyBusinessOrEducationProviderPage } from '../pages/paf-what-is-the-type-of-company-business-or-education-provider-page';
import { pafTheOrganisationPage } from '../pages/paf-the-organisation-page';
import { pafDoYouWantToReportAnotherCrimeByTheSamePersonOrBusinessPage } from '../pages/paf-do-you-want-to-report-another-crime-by-the-same-person-or-business-page';
import { pafPleaseAttachAnyDocumentsWhichMayHelpUsInvestigateThisCrimePage } from '../pages/paf-please-attach-any-documents-which-may-help-us-investigate-this-crime-page';
import { pafOtherInformationPage } from '../pages/paf-other-information-page';
import { pafDoYouWantToTellUsAboutAnotherPersonWhoIsInvolvedInTheSameCrimePage } from '../pages/paf-do-you-want-to-tell-us-about-another-person-who-is-involved-in-the-same-crime-page';
import { pafWhatIsThePersonsAddressOutsideUKPage } from '../pages/paf-what-is-the-persons-address-outside-uk-page';
import { pafWhatIsThePersonsAddressUKPage } from '../pages/paf-what-is-the-persons-address-uk-page';
import { pafWhatIsThePersonSApproximateAgePage } from '../pages/paf-what-is-the-person-s-approximate-age-page';
import { pafPleaseTellUsAnythingElseAboutThePersonYouAreReportingThatYouThinkWeShouldKnowPage } from '../pages/paf-please-tell-us-anything-else-about-the-person-you-are-reporting-that-you-think-we-should-know-page';
import { pafWhatIsThePersonContactDetailsIfKnownUkPage } from '../pages/paf-what-is-the-person-contact-details-if-known-uk-page';
import { pafWhatIsThePersonContactDetailsIfKnownPage } from '../pages/paf-what-is-the-person-contact-details-if-known-page';
import { pafWhatIsThePersonSDateOfBirthPage } from '../pages/paf-what-is-the-person-s-date-of-birth-page';
import { pafWhatIsThePersonGenderPage } from '../pages/paf-what-is-the-person-gender-page';
import { pafWhatAreThePersonFormsOfIdentificationPage } from '../pages/paf-what-are-the-person-forms-of-identification-page';
import { pafWhatIsThePersonSNamePage } from '../pages/paf-what-is-the-person-s-name-page';
import { pafWhatIsThePersonNationalityPage } from '../pages/paf-what-is-the-person-nationality-page';
import { pafWhatIsTheCompanysContactDetailsIfKnownPage } from '../pages/paf-what-is-the-companys-contact-details-if-known-page';
import { pafWhatIsTheNameOfTheCompanyThePersonWorksAtPage } from '../pages/paf-what-is-the-name-of-the-company-the-person-works-at-page';
import { pafCompanyOwnerPersonPage } from '../pages/paf-company-owner-person-page';
import { pafWhatDaysDoesThePersonWorkPage } from '../pages/paf-what-days-does-the-person-work-page';
import { pafWhatHoursOfTheDayDoesThePersonWorkPage } from '../pages/paf-what-hours-of-the-day-does-the-person-work-page';
import { pafDoYouKnowIfThePersonHasAJobPage } from '../pages/paf-do-you-know-if-the-person-has-a-job-page';
import { pafWhatTypeOfJobOrOccupationDoesThePersonHavePage } from '../pages/paf-what-type-of-job-or-occupation-does-the-person-have-page';
import { pafDoYouKnowWhereThePersonWorksPage } from '../pages/paf-do-you-know-where-the-person-works-page';
import { pafWhatIsThePersonsPlaceOfBirthPage } from '../pages/paf-what-is-the-persons-place-of-birth-page';
import { pafThePersonPage } from '../pages/paf-the-person-page';
import { pafWhatIsTheInstitutionsAddressIfKnownPage } from '../pages/paf-what-is-the-institutions-address-if-known-page';
import { pafWhatIsTheInstitutionsContactDetailsIfKnownPage } from '../pages/paf-what-is-the-institutions-contact-details-if-known-page';
import { pafWhatDaysDoesThePersonStudyPage } from '../pages/paf-what-days-does-the-person-study-page';
import { pafWhatHoursOfTheDayDoesThePersonStudyPage } from '../pages/paf-what-hours-of-the-day-does-the-person-study-page';
import { pafInstitutionOwnerPage } from '../pages/paf-institution-owner-page';
import { pafDoesThePersonStudyInTheUKPage } from '../pages/paf-does-the-person-study-in-the-uk-page';
import { pafWhatIsTheNameOfCollegeOrUniversityPage } from '../pages/paf-what-is-the-name-of-college-or-university-page';
import { pafDoesThePersonStudyPage } from '../pages/paf-does-the-person-study-page';
import { pafDoYouKnowTheCourseOrTheSubjectOfStudyPage } from '../pages/paf-do-you-know-the-course-or-the-subject-of-study-page';
import { pafDoYouKnowWhereInTheUKThePersonStudiesPage } from '../pages/paf-do-you-know-where-in-the-uk-the-person-studies-page';
import { pafDoesThePersonOwnACarOrOtherVehiclePage } from '../pages/paf-does-the-person-own-a-car-or-other-vehicle-page';
import { pafWhatAreTheVehiclesDetailsPage } from '../pages/paf-what-are-the-vehicles-details-page';
import { pafPersonWhatIsTheVehicleTypePage } from '../pages/paf-person-what-is-the-vehicle-type-page';
import { pafTravellingToTheUKPage } from '../pages/paf-travelling-to-the-uk-page';
import { pafWhatTypeOfAddressIsItOutsideUkPage } from '../pages/paf-what-type-of-address-is-it-outside-uk-page';
import { pafWhatTypeOfAddressIsItPage } from '../pages/paf-what-type-of-address-is-it-page';
import { pafWhereIsThePersonNowPage } from '../pages/paf-where-is-the-person-now-page';

export type Pages = {
  basePage: basePage;
  pafReportAnImmigrationOrCustomsCrimePublicAllegationsFormPage: pafReportAnImmigrationOrCustomsCrimePublicAllegationsFormPage;
  pafWhatIsTheCrimeYouAreReportingPage: pafWhatIsTheCrimeYouAreReportingPage;
  pafAreThereChildrenInvolvedAChildIsAnyoneUnder18YearsOfAgePage: pafAreThereChildrenInvolvedAChildIsAnyoneUnder18YearsOfAgePage;
  pafWhenIsTheCrimeHappeningPage: pafWhenIsTheCrimeHappeningPage;
  pafWhenWillTheCrimeHappenPage: pafWhenWillTheCrimeHappenPage;
  pafTellUsTheTimeAndDateTheCrimeWillHappenIfYouKnowThemPage: pafTellUsTheTimeAndDateTheCrimeWillHappenIfYouKnowThemPage;
  pafIfYouHaveAnyMoreInformationAboutWhenItIsHappeningPleaseTellUsHerePage: pafIfYouHaveAnyMoreInformationAboutWhenItIsHappeningPleaseTellUsHerePage;
  pafDoesTheCrimeInvolveAnyVehiclesTransportOrTravelPage: pafDoesTheCrimeInvolveAnyVehiclesTransportOrTravelPage;
  pafCrimeTransportVehicleTypePage: pafCrimeWhatIsTheVehicleTypePage;
  pafWhatAreTheVehicleDetailsPage: pafWhatAreTheVehicleDetailsPage;
  pafWhatIsTheBoatTypePage: pafWhatIsTheBoatTypePage;
  pafWhatAreTheBoatDetailsPage: pafWhatAreTheBoatDetailsPage;
  pafWhatAreTheTrainDetailsPage: pafWhatAreTheTrainDetailsPage;
  pafWhatAreTheAeroplaneDetailsPage: pafWhatAreTheAeroplaneDetailsPage;
  pafTellUsWhichOfTheFollowingTheCrimeInvolvesPage: pafTellUsWhichOfTheFollowingTheCrimeInvolvesPage;
  pafDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage: pafDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage;
  pafDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage: pafDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage;
  pafThePersonPage: pafThePersonPage;
  pafPersonNamePage: pafWhatIsThePersonSNamePage;
  pafPersonDobPage: pafWhatIsThePersonSDateOfBirthPage;
  pafPersonAgePage: pafWhatIsThePersonSApproximateAgePage;
  pafPersonNationalityPage: pafWhatIsThePersonNationalityPage;
  pafWhatIsThePersonsPlaceOfBirthPage: pafWhatIsThePersonsPlaceOfBirthPage;
  pafPersonGenderPage: pafWhatIsThePersonGenderPage;
  pafPersonIdPage: pafWhatAreThePersonFormsOfIdentificationPage;
  pafWhereIsThePersonNowPage: pafWhereIsThePersonNowPage;
  pafWhatIsThePersonsAddressUKPage: pafWhatIsThePersonsAddressUKPage;
  pafWhatIsThePersonsAddressOutsideUKPage: pafWhatIsThePersonsAddressOutsideUKPage;
  pafTravellingToTheUKPage: pafTravellingToTheUKPage;
  pafPersonWhatTypeOfAddressIsItPage: pafWhatTypeOfAddressIsItPage;
  pafPersonWhatTypeOfAddressIsItOutsideUkPage: pafWhatTypeOfAddressIsItOutsideUkPage;
  pafPersonContactDetailsPage: pafWhatIsThePersonContactDetailsIfKnownPage;
  pafPersonContactDetailsOutsideUkPage: pafWhatIsThePersonContactDetailsIfKnownUkPage;
  pafDoYouKnowIfThePersonHasAJobPage: pafDoYouKnowIfThePersonHasAJobPage;
  pafWhatTypeOfJobOrOccupationDoesThePersonHavePage: pafWhatTypeOfJobOrOccupationDoesThePersonHavePage;
  pafWhatHoursOfTheDayDoesThePersonWorkPage: pafWhatHoursOfTheDayDoesThePersonWorkPage;
  pafWhatDaysDoesThePersonWorkPage: pafWhatDaysDoesThePersonWorkPage;
  pafDoYouKnowWhereThePersonWorksPage: pafDoYouKnowWhereThePersonWorksPage;
  pafWhatIsTheNameOfTheCompanyThePersonWorksAtPage: pafWhatIsTheNameOfTheCompanyThePersonWorksAtPage;
  pafWhatIsTheCompanysContactDetailsIfKnownPage: pafWhatIsTheCompanysContactDetailsIfKnownPage;
  pafPersonOccupationCompanyOwnerPage: pafCompanyOwnerPersonPage;
  pafDoesThePersonStudyPage: pafDoesThePersonStudyPage;
  pafDoYouKnowTheCourseOrTheSubjectOfStudyPage: pafDoYouKnowTheCourseOrTheSubjectOfStudyPage;
  pafDoesThePersonStudyInTheUKPage: pafDoesThePersonStudyInTheUKPage;
  pafWhatHoursOfTheDayDoesThePersonStudyPage: pafWhatHoursOfTheDayDoesThePersonStudyPage;
  pafWhatDaysDoesThePersonStudyPage: pafWhatDaysDoesThePersonStudyPage;
  pafDoYouKnowWhereInTheUKThePersonStudiesPage: pafDoYouKnowWhereInTheUKThePersonStudiesPage;
  pafWhatIsTheNameOfCollegeOrUniversityPage: pafWhatIsTheNameOfCollegeOrUniversityPage;
  pafWhatIsTheInstitutionsAddressIfKnownPage: pafWhatIsTheInstitutionsAddressIfKnownPage;
  pafWhatIsTheInstitutionsContactDetailsIfKnownPage: pafWhatIsTheInstitutionsContactDetailsIfKnownPage;
  pafInstitutionOwnerPage: pafInstitutionOwnerPage;
  pafDoesThePersonOwnACarOrOtherVehiclePage: pafDoesThePersonOwnACarOrOtherVehiclePage;
  pafPersonTransportVehicleTypePage: pafPersonWhatIsTheVehicleTypePage;
  pafWhatAreTheVehiclesDetailsPage: pafWhatAreTheVehiclesDetailsPage;
  pafPleaseTellUsAnythingElseAboutThePersonYouAreReportingThatYouThinkWeShouldKnowPage: pafPleaseTellUsAnythingElseAboutThePersonYouAreReportingThatYouThinkWeShouldKnowPage;
  pafDoYouWantToTellUsAboutAnotherPersonWhoIsInvolvedInTheSameCrimePage: pafDoYouWantToTellUsAboutAnotherPersonWhoIsInvolvedInTheSameCrimePage;
  pafAdditionalPersonNamePage: pafWhatIsThePersonSNameAdditionalPage;
  pafAdditionalPersonDobPage: pafWhatIsThePersonSDateOfBirthAdditionalPage;
  pafAdditionalPersonAgePage: pafWhatIsThePersonSApproximateAgeAdditionalPage;
  pafAdditionalPersonNationalityPage: pafWhatIsThePersonNationalityAdditionalPage;
  pafAdditionalPersonGenderPage: pafWhatIsThePersonGenderAdditionalPage;
  pafAdditionalPersonIdPage: pafWhatAreThePersonFormsOfIdentificationAdditionalPage;
  pafAdditionalPeoplePage: pafAdditionalPeoplePage;
  pafTheOrganisationPage: pafTheOrganisationPage;
  pafWhatIsTheCompanyBusinessOrEducationProviderIfKnownPage: pafWhatIsTheCompanyBusinessOrEducationProviderIfKnownPage;
  pafWhatIsTheAddressOfTheCompanyBusinessOrEducationProviderIfKnownPage: pafWhatIsTheAddressOfTheCompanyBusinessOrEducationProviderIfKnownPage;
  pafEnterTheCompanyBusinessOrEducationProvidersContactDetailsIfKnownPage: pafEnterTheCompanyBusinessOrEducationProvidersContactDetailsIfKnownPage;
  pafWhatIsTheTypeOfCompanyBusinessOrEducationProviderPage: pafWhatIsTheTypeOfCompanyBusinessOrEducationProviderPage;
  pafOrganisationCompanyOwnerPage: pafCompanyOwnerOrganisationPage;
  pafPleaseTellUsAnythingElseAboutTheCompanyBusinessOrEducationProviderThatYouThinkWeShouldKnowPage: pafPleaseTellUsAnythingElseAboutTheCompanyBusinessOrEducationProviderThatYouThinkWeShouldKnowPage;
  pafDoYouWantToTellUsAboutAnotherCompanyBusinessOrEducationProviderThatIsInvolvedInTheSameCrimePage: pafDoYouWantToTellUsAboutAnotherCompanyBusinessOrEducationProviderThatIsInvolvedInTheSameCrimePage;
  pafOtherInformationPage: pafOtherInformationPage;
  pafDoYouWantToReportAnotherCrimeByTheSamePersonOrBusinessPage: pafDoYouWantToReportAnotherCrimeByTheSamePersonOrBusinessPage;
  pafPleaseAttachAnyDocumentsWhichMayHelpUsInvestigateThisCrimePage: pafPleaseAttachAnyDocumentsWhichMayHelpUsInvestigateThisCrimePage;
  pafAboutYouPage: pafAboutYouPage;
  pafDoesAnyoneElseKnowAboutTheCrimePage: pafDoesAnyoneElseKnowAboutTheCrimePage;
  pafHaveYouReportedTheCrimeBeforePage: pafHaveYouReportedTheCrimeBeforePage;
  pafHowDoYouKnowThisPersonThesePeoplePage: pafHowDoYouKnowThisPersonThesePeoplePage;
  pafCanWeActOnThisInformationWithoutPuttingYouOrOthersAtRiskPage: pafCanWeActOnThisInformationWithoutPuttingYouOrOthersAtRiskPage;
  pafPleaseProvideYourDetailsPage: pafPleaseProvideYourDetailsPage;
  pafWhatIsYourDateOfBirthPage: pafWhatIsYourDateOfBirthPage;
  pafWhatIsYourNationalityPage: pafWhatIsYourNationalityPage;
  pafWhatIsYourGenderPage: pafWhatIsYourGenderPage;
  pafCanWeContactYouIfRequiredToDiscussTheInformationYouHaveProvidedPage: pafCanWeContactYouIfRequiredToDiscussTheInformationYouHaveProvidedPage;
  pafAreYouOver18Page: pafAreYouOver18Page;
  pafCheckYourAnswersBeforeSubmittingYourApplicationPage: pafCheckYourAnswersBeforeSubmittingYourApplicationPage;
  pafDeclarationPage: pafDeclarationPage;
};

export const test = base.extend<{ pages: Pages }>({
  pages: async ({ page }, use) => {
    await use({
      basePage: new basePage(page),
      pafReportAnImmigrationOrCustomsCrimePublicAllegationsFormPage: new pafReportAnImmigrationOrCustomsCrimePublicAllegationsFormPage(page),
      pafWhatIsTheCrimeYouAreReportingPage: new pafWhatIsTheCrimeYouAreReportingPage(page),
      pafAreThereChildrenInvolvedAChildIsAnyoneUnder18YearsOfAgePage: new pafAreThereChildrenInvolvedAChildIsAnyoneUnder18YearsOfAgePage(page),
      pafWhenIsTheCrimeHappeningPage: new pafWhenIsTheCrimeHappeningPage(page),
      pafWhenWillTheCrimeHappenPage: new pafWhenWillTheCrimeHappenPage(page),
      pafTellUsTheTimeAndDateTheCrimeWillHappenIfYouKnowThemPage: new pafTellUsTheTimeAndDateTheCrimeWillHappenIfYouKnowThemPage(page),
      pafIfYouHaveAnyMoreInformationAboutWhenItIsHappeningPleaseTellUsHerePage: new pafIfYouHaveAnyMoreInformationAboutWhenItIsHappeningPleaseTellUsHerePage(page),
      pafDoesTheCrimeInvolveAnyVehiclesTransportOrTravelPage: new pafDoesTheCrimeInvolveAnyVehiclesTransportOrTravelPage(page),
      pafCrimeTransportVehicleTypePage: new pafCrimeWhatIsTheVehicleTypePage(page),
      pafWhatAreTheVehicleDetailsPage: new pafWhatAreTheVehicleDetailsPage(page),
      pafWhatIsTheBoatTypePage: new pafWhatIsTheBoatTypePage(page),
      pafWhatAreTheBoatDetailsPage: new pafWhatAreTheBoatDetailsPage(page),
      pafWhatAreTheTrainDetailsPage: new pafWhatAreTheTrainDetailsPage(page),
      pafWhatAreTheAeroplaneDetailsPage: new pafWhatAreTheAeroplaneDetailsPage(page),
      pafTellUsWhichOfTheFollowingTheCrimeInvolvesPage: new pafTellUsWhichOfTheFollowingTheCrimeInvolvesPage(page),
      pafDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage: new pafDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage(page),
      pafDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage: new pafDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage(page),
      pafThePersonPage: new pafThePersonPage(page),
      pafPersonNamePage: new pafWhatIsThePersonSNamePage(page),
      pafPersonDobPage: new pafWhatIsThePersonSDateOfBirthPage(page),
      pafPersonAgePage: new pafWhatIsThePersonSApproximateAgePage(page),
      pafPersonNationalityPage: new pafWhatIsThePersonNationalityPage(page),
      pafWhatIsThePersonsPlaceOfBirthPage: new pafWhatIsThePersonsPlaceOfBirthPage(page),
      pafPersonGenderPage: new pafWhatIsThePersonGenderPage(page),
      pafPersonIdPage: new pafWhatAreThePersonFormsOfIdentificationPage(page),
      pafWhereIsThePersonNowPage: new pafWhereIsThePersonNowPage(page),
      pafWhatIsThePersonsAddressUKPage: new pafWhatIsThePersonsAddressUKPage(page),
      pafWhatIsThePersonsAddressOutsideUKPage: new pafWhatIsThePersonsAddressOutsideUKPage(page),
      pafTravellingToTheUKPage: new pafTravellingToTheUKPage(page),
      pafPersonWhatTypeOfAddressIsItPage: new pafWhatTypeOfAddressIsItPage(page),
      pafPersonWhatTypeOfAddressIsItOutsideUkPage: new pafWhatTypeOfAddressIsItOutsideUkPage(page),
      pafPersonContactDetailsPage: new pafWhatIsThePersonContactDetailsIfKnownPage(page),
      pafPersonContactDetailsOutsideUkPage: new pafWhatIsThePersonContactDetailsIfKnownUkPage(page),
      pafDoYouKnowIfThePersonHasAJobPage: new pafDoYouKnowIfThePersonHasAJobPage(page),
      pafWhatTypeOfJobOrOccupationDoesThePersonHavePage: new pafWhatTypeOfJobOrOccupationDoesThePersonHavePage(page),
      pafWhatHoursOfTheDayDoesThePersonWorkPage: new pafWhatHoursOfTheDayDoesThePersonWorkPage(page),
      pafWhatDaysDoesThePersonWorkPage: new pafWhatDaysDoesThePersonWorkPage(page),
      pafDoYouKnowWhereThePersonWorksPage: new pafDoYouKnowWhereThePersonWorksPage(page),
      pafWhatIsTheNameOfTheCompanyThePersonWorksAtPage: new pafWhatIsTheNameOfTheCompanyThePersonWorksAtPage(page),
      pafWhatIsTheCompanysContactDetailsIfKnownPage: new pafWhatIsTheCompanysContactDetailsIfKnownPage(page),
      pafPersonOccupationCompanyOwnerPage: new pafCompanyOwnerPersonPage(page),
      pafDoesThePersonStudyPage: new pafDoesThePersonStudyPage(page),
      pafDoYouKnowTheCourseOrTheSubjectOfStudyPage: new pafDoYouKnowTheCourseOrTheSubjectOfStudyPage(page),
      pafDoesThePersonStudyInTheUKPage: new pafDoesThePersonStudyInTheUKPage(page),
      pafWhatHoursOfTheDayDoesThePersonStudyPage: new pafWhatHoursOfTheDayDoesThePersonStudyPage(page),
      pafWhatDaysDoesThePersonStudyPage: new pafWhatDaysDoesThePersonStudyPage(page),
      pafDoYouKnowWhereInTheUKThePersonStudiesPage: new pafDoYouKnowWhereInTheUKThePersonStudiesPage(page),
      pafWhatIsTheNameOfCollegeOrUniversityPage: new pafWhatIsTheNameOfCollegeOrUniversityPage(page),
      pafWhatIsTheInstitutionsAddressIfKnownPage: new pafWhatIsTheInstitutionsAddressIfKnownPage(page),
      pafWhatIsTheInstitutionsContactDetailsIfKnownPage: new pafWhatIsTheInstitutionsContactDetailsIfKnownPage(page),
      pafInstitutionOwnerPage: new pafInstitutionOwnerPage(page),
      pafDoesThePersonOwnACarOrOtherVehiclePage: new pafDoesThePersonOwnACarOrOtherVehiclePage(page),
      pafPersonTransportVehicleTypePage: new pafPersonWhatIsTheVehicleTypePage(page),
      pafWhatAreTheVehiclesDetailsPage: new pafWhatAreTheVehiclesDetailsPage(page),
      pafPleaseTellUsAnythingElseAboutThePersonYouAreReportingThatYouThinkWeShouldKnowPage: new pafPleaseTellUsAnythingElseAboutThePersonYouAreReportingThatYouThinkWeShouldKnowPage(page),
      pafDoYouWantToTellUsAboutAnotherPersonWhoIsInvolvedInTheSameCrimePage: new pafDoYouWantToTellUsAboutAnotherPersonWhoIsInvolvedInTheSameCrimePage(page),
      pafAdditionalPersonNamePage: new pafWhatIsThePersonSNameAdditionalPage(page),
      pafAdditionalPersonDobPage: new pafWhatIsThePersonSDateOfBirthAdditionalPage(page),
      pafAdditionalPersonAgePage: new pafWhatIsThePersonSApproximateAgeAdditionalPage(page),
      pafAdditionalPersonNationalityPage: new pafWhatIsThePersonNationalityAdditionalPage(page),
      pafAdditionalPersonGenderPage: new pafWhatIsThePersonGenderAdditionalPage(page),
      pafAdditionalPersonIdPage: new pafWhatAreThePersonFormsOfIdentificationAdditionalPage(page),
      pafAdditionalPeoplePage: new pafAdditionalPeoplePage(page),
      pafTheOrganisationPage: new pafTheOrganisationPage(page),
      pafWhatIsTheCompanyBusinessOrEducationProviderIfKnownPage: new pafWhatIsTheCompanyBusinessOrEducationProviderIfKnownPage(page),
      pafWhatIsTheAddressOfTheCompanyBusinessOrEducationProviderIfKnownPage: new pafWhatIsTheAddressOfTheCompanyBusinessOrEducationProviderIfKnownPage(page),
      pafEnterTheCompanyBusinessOrEducationProvidersContactDetailsIfKnownPage: new pafEnterTheCompanyBusinessOrEducationProvidersContactDetailsIfKnownPage(page),
      pafWhatIsTheTypeOfCompanyBusinessOrEducationProviderPage: new pafWhatIsTheTypeOfCompanyBusinessOrEducationProviderPage(page),
      pafOrganisationCompanyOwnerPage: new pafCompanyOwnerOrganisationPage(page),
      pafPleaseTellUsAnythingElseAboutTheCompanyBusinessOrEducationProviderThatYouThinkWeShouldKnowPage: new pafPleaseTellUsAnythingElseAboutTheCompanyBusinessOrEducationProviderThatYouThinkWeShouldKnowPage(page),
      pafDoYouWantToTellUsAboutAnotherCompanyBusinessOrEducationProviderThatIsInvolvedInTheSameCrimePage: new pafDoYouWantToTellUsAboutAnotherCompanyBusinessOrEducationProviderThatIsInvolvedInTheSameCrimePage(page),
      pafOtherInformationPage: new pafOtherInformationPage(page),
      pafDoYouWantToReportAnotherCrimeByTheSamePersonOrBusinessPage: new pafDoYouWantToReportAnotherCrimeByTheSamePersonOrBusinessPage(page),
      pafPleaseAttachAnyDocumentsWhichMayHelpUsInvestigateThisCrimePage: new pafPleaseAttachAnyDocumentsWhichMayHelpUsInvestigateThisCrimePage(page),
      pafAboutYouPage: new pafAboutYouPage(page),
      pafDoesAnyoneElseKnowAboutTheCrimePage: new pafDoesAnyoneElseKnowAboutTheCrimePage(page),
      pafHaveYouReportedTheCrimeBeforePage: new pafHaveYouReportedTheCrimeBeforePage(page),
      pafHowDoYouKnowThisPersonThesePeoplePage: new pafHowDoYouKnowThisPersonThesePeoplePage(page),
      pafCanWeActOnThisInformationWithoutPuttingYouOrOthersAtRiskPage: new pafCanWeActOnThisInformationWithoutPuttingYouOrOthersAtRiskPage(page),
      pafPleaseProvideYourDetailsPage: new pafPleaseProvideYourDetailsPage(page),
      pafWhatIsYourDateOfBirthPage: new pafWhatIsYourDateOfBirthPage(page),
      pafWhatIsYourNationalityPage: new pafWhatIsYourNationalityPage(page),
      pafWhatIsYourGenderPage: new pafWhatIsYourGenderPage(page),
      pafCanWeContactYouIfRequiredToDiscussTheInformationYouHaveProvidedPage: new pafCanWeContactYouIfRequiredToDiscussTheInformationYouHaveProvidedPage(page),
      pafAreYouOver18Page: new pafAreYouOver18Page(page),
      pafCheckYourAnswersBeforeSubmittingYourApplicationPage: new pafCheckYourAnswersBeforeSubmittingYourApplicationPage(page),
      pafDeclarationPage: new pafDeclarationPage(page),
    });
  },
});

export const expect = test.expect;
