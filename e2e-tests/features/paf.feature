@PafRegressionCI @PafRegression
Feature: PAF - Public Allegations Form

  Scenario Outline: PAF - E2E journey scenarios
    Given I visit the Public Allegations Form page
    Then link text "Crimestoppers" is displayed and is associated to url "https://crimestoppers-uk.org"
    When I fill out my answers for the Public Allegations Form journey pertaining to "<Test Scenarios>"
    Then I am navigated to "Application successful" page
    Examples:
      | Test Scenarios                                                                      |
      | Immigration crime - Select all checkboxes (with person details and organisation)    |
      | Smuggling - Select all checkboxes (travelling person)                               |
      | Immigration crime - Select all checkboxes (no person or organisation)               |
      | Smuggling - Select all checkboxes (future crime, no person or organisation)         |
      | Immigration crime - Illegal workers, lied on application & other immigration crimes |


  Scenario: PAF - Able to add additional people
    Given I visit the Public Allegations Form page
    When I complete the Public Allegations form to Additional People page
    Then I should see "Change", "Delete" options for the additional people page
    And I should see 'Person 1' on the Additional People page
    And I should see the 'Add another person' button for adding additional person's details
    When I choose to add another person by selecting the Add another person link
    Then I am navigated to "What is the person's name?" page
    When I complete the add another person process by filling out all required pages
    Then I am navigated to "Additional People" page
    And I should see 'Person 2' on the Additional People page
