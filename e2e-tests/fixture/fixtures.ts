import { test as base } from 'playwright-bdd';
import { basePage } from '../pages/base-page';
import { pafAreYouOver18Page } from '../pages/paf-about-you-are-you-over18.page';
import { pafCanWeActOnThisInformationWithoutPuttingYouOrOthersAtRiskPage } from '../pages/paf-about-you-can-use-info-without-risk.page';
import { pafCanWeContactYouIfRequiredToDiscussTheInformationYouHaveProvidedPage } from '../pages/paf-about-you-contact.page';
import { pafPleaseProvideYourDetailsPage } from '../pages/paf-about-you-details.page';
import { pafWhatIsYourDateOfBirthPage } from '../pages/paf-about-you-dob.page';
import { pafDoesAnyoneElseKnowAboutTheCrimePage } from '../pages/paf-about-you-does-anyone-else-know.page';
import { pafWhatIsYourGenderPage } from '../pages/paf-about-you-gender.page';
import { pafHaveYouReportedTheCrimeBeforePage } from '../pages/paf-about-you-have-you-reported-before.page';
import { pafHowDoYouKnowThisPersonThesePeoplePage } from '../pages/paf-about-you-how-do-you-know-the-person.page';
import { pafWhatIsYourNationalityPage } from '../pages/paf-about-you-nationality.page';
import { pafAboutYouPage } from '../pages/paf-about-you.page';
import { pafWhatIsThePersonSApproximateAgeAdditionalPage } from '../pages/paf-additional-person-age.page';
import { pafAdditionalPeoplePage } from '../pages/paf-additional-person-details.page';
import { pafWhatIsThePersonSDateOfBirthAdditionalPage } from '../pages/paf-additional-person-dob.page';
import { pafWhatIsThePersonGenderAdditionalPage } from '../pages/paf-additional-person-gender.page';
import { pafWhatAreThePersonFormsOfIdentificationAdditionalPage } from '../pages/paf-additional-person-id.page';
import { pafWhatIsThePersonSNameAdditionalPage } from '../pages/paf-additional-person-name.page';
import { pafWhatIsThePersonNationalityAdditionalPage } from '../pages/paf-additional-person-nationality.page';
import { pafCheckYourAnswersBeforeSubmittingYourApplicationPage } from '../pages/paf-check-your-answers.page';
import { pafDoYouWantToTellUsAboutAnotherLocationWhereTheCrimeIsTakingPlacePage } from '../pages/paf-crime-another-location.page';
import { pafAreThereChildrenInvolvedAChildIsAnyoneUnder18YearsOfAgePage } from '../pages/paf-crime-children.page';
import { pafTellUsTheTimeAndDateTheCrimeWillHappenIfYouKnowThemPage } from '../pages/paf-crime-date-time-crime-will-happen.page';
import { pafTellUsWhichOfTheFollowingTheCrimeInvolvesPage } from '../pages/paf-crime-delivery.page';
import { pafDoYouKnowWhereTheCrimeTakesPlaceTookPlaceOrWillTakePlacePage } from '../pages/paf-crime-location.page';
import { pafIfYouHaveAnyMoreInformationAboutWhenItIsHappeningPleaseTellUsHerePage } from '../pages/paf-crime-more-information.page';
import { pafWhatAreTheAeroplaneDetailsPage } from '../pages/paf-crime-transport-aeroplane-details.page';
import { pafWhatAreTheBoatDetailsPage } from '../pages/paf-crime-transport-boat-details.page';
import { pafWhatIsTheBoatTypePage } from '../pages/paf-crime-transport-boat-type.page';
import { pafDoesTheCrimeInvolveAnyVehiclesTransportOrTravelPage } from '../pages/paf-crime-transport.page';
import { pafWhatAreTheTrainDetailsPage } from '../pages/paf-crime-transport-train-details.page';
import { pafWhatAreTheVehicleDetailsPage } from '../pages/paf-crime-transport-vehicle-details.page';
import { pafCrimeWhatIsTheVehicleTypePage } from '../pages/paf-crime-transport-vehicle-type.page';
import { pafWhatIsTheCrimeYouAreReportingPage } from '../pages/paf-crime-type.page';
import { pafWhenIsTheCrimeHappeningPage } from '../pages/paf-crime-when-crime-happened.page';
import { pafWhenWillTheCrimeHappenPage } from '../pages/paf-crime-when-will-crime-happen.page';
import { pafDeclarationPage } from '../pages/paf-declaration.page';
import { pafReportAnImmigrationOrCustomsCrimePublicAllegationsFormPage } from '../pages/paf-home.page';
import { pafWhatIsTheAddressOfTheCompanyBusinessOrEducationProviderIfKnownPage } from '../pages/paf-organisation-company-address.page';
import { pafDoYouWantToTellUsAboutAnotherCompanyBusinessOrEducationProviderThatIsInvolvedInTheSameCrimePage } from '../pages/paf-organisation-company-another-company.page';
import { pafEnterTheCompanyBusinessOrEducationProvidersContactDetailsIfKnownPage } from '../pages/paf-organisation-company-contact.page';
import { pafWhatIsTheCompanyBusinessOrEducationProviderIfKnownPage } from '../pages/paf-organisation-company-name.page';
import { pafPleaseTellUsAnythingElseAboutTheCompanyBusinessOrEducationProviderThatYouThinkWeShouldKnowPage } from '../pages/paf-organisation-company-other-info.page';
import { pafCompanyOwnerOrganisationPage } from '../pages/paf-organisation-company-owner.page';
import { pafWhatIsTheTypeOfCompanyBusinessOrEducationProviderPage } from '../pages/paf-organisation-company-type.page';
import { pafTheOrganisationPage } from '../pages/paf-organisation.page';
import { pafDoYouWantToReportAnotherCrimeByTheSamePersonOrBusinessPage } from '../pages/paf-other-information-another-crime.page';
import { pafPleaseAttachAnyDocumentsWhichMayHelpUsInvestigateThisCrimePage } from '../pages/paf-other-information-file-upload.page';
import { pafOtherInformationPage } from '../pages/paf-other-information.page';
import { pafDoYouWantToTellUsAboutAnotherPersonWhoIsInvolvedInTheSameCrimePage } from '../pages/paf-person-additional-people.page';
import { pafWhatIsThePersonsAddressOutsideUKPage } from '../pages/paf-person-address-outside-uk.page';
import { pafWhatIsThePersonsAddressUKPage } from '../pages/paf-person-address-uk.page';
import { pafWhatIsThePersonSApproximateAgePage } from '../pages/paf-person-age.page';
import { pafPleaseTellUsAnythingElseAboutThePersonYouAreReportingThatYouThinkWeShouldKnowPage } from '../pages/paf-person-anything-else.page';
import { pafWhatIsThePersonContactDetailsIfKnownUkPage } from '../pages/paf-person-contact-details-outside-uk.page';
import { pafWhatIsThePersonContactDetailsIfKnownPage } from '../pages/paf-person-contact-details.page';
import { pafWhatIsThePersonSDateOfBirthPage } from '../pages/paf-person-dob.page';
import { pafWhatIsThePersonGenderPage } from '../pages/paf-person-gender.page';
import { pafWhatAreThePersonFormsOfIdentificationPage } from '../pages/paf-person-id.page';
import { pafWhatIsThePersonSNamePage } from '../pages/paf-person-name.page';
import { pafWhatIsThePersonNationalityPage } from '../pages/paf-person-nationality.page';
import { pafWhatIsTheCompanysContactDetailsIfKnownPage } from '../pages/paf-person-occupation-company-address.page';
import { pafWhatIsTheNameOfTheCompanyThePersonWorksAtPage } from '../pages/paf-person-occupation-company-name.page';
import { pafCompanyOwnerPersonPage } from '../pages/paf-person-occupation-company-owner.page';
import { pafWhatDaysDoesThePersonWorkPage } from '../pages/paf-person-occupation-days.page';
import { pafWhatHoursOfTheDayDoesThePersonWorkPage } from '../pages/paf-person-occupation-hours.page';
import { pafDoYouKnowIfThePersonHasAJobPage } from '../pages/paf-person-occupation.page';
import { pafWhatTypeOfJobOrOccupationDoesThePersonHavePage } from '../pages/paf-person-occupation-type.page';
import { pafDoYouKnowWhereThePersonWorksPage } from '../pages/paf-person-occupation-where.page';
import { pafWhatIsThePersonsPlaceOfBirthPage } from '../pages/paf-person-place-of-birth.page';
import { pafThePersonPage } from '../pages/paf-person-report.page';
import { pafWhatIsTheInstitutionsAddressIfKnownPage } from '../pages/paf-person-study-address.page';
import { pafWhatIsTheInstitutionsContactDetailsIfKnownPage } from '../pages/paf-person-study-contact.page';
import { pafWhatDaysDoesThePersonStudyPage } from '../pages/paf-person-study-days.page';
import { pafWhatHoursOfTheDayDoesThePersonStudyPage } from '../pages/paf-person-study-hours.page';
import { pafInstitutionOwnerPage } from '../pages/paf-person-study-institution-owner.page';
import { pafDoesThePersonStudyInTheUKPage } from '../pages/paf-person-study-in-the-uk.page';
import { pafWhatIsTheNameOfCollegeOrUniversityPage } from '../pages/paf-person-study-name.page';
import { pafDoesThePersonStudyPage } from '../pages/paf-person-study.page';
import { pafDoYouKnowTheCourseOrTheSubjectOfStudyPage } from '../pages/paf-person-study-subject.page';
import { pafDoYouKnowWhereInTheUKThePersonStudiesPage } from '../pages/paf-person-study-where.page';
import { pafDoesThePersonOwnACarOrOtherVehiclePage } from '../pages/paf-person-transport.page';
import { pafWhatAreTheVehiclesDetailsPage } from '../pages/paf-person-transport-vehicle-details.page';
import { pafPersonWhatIsTheVehicleTypePage } from '../pages/paf-person-transport-vehicle-type.page';
import { pafTravellingToTheUKPage } from '../pages/paf-person-travelling-to-the-uk.page';
import { pafWhatTypeOfAddressIsItOutsideUkPage } from '../pages/paf-person-what-type-of-address-is-it-outside-uk.page';
import { pafWhatTypeOfAddressIsItPage } from '../pages/paf-person-what-type-of-address-is-it.page';
import { pafWhereIsThePersonNowPage } from '../pages/paf-person-where-is-the-person-now.page';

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
