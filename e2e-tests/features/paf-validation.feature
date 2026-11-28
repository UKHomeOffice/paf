@PafRegressionCI @PafRegression
Feature: PAF validation

  Scenario: Validate required answers and the future crime date
    Given I visit the Public Allegations Form page
    When I choose to complete "Report an immigration or customs crime" page
# What is the crime you are reporting?
    And I select continue
    Then I should see "There is a problem" error message displayed
    And I should see "You must tell us what the criminals are planning or doing. This will help us to send the information to the right team immediately." error summary
    When I select 'Immigration Crime' for "What is the crime you are reporting?" page
    And I select continue
    Then I should see "There is a problem" error message displayed
    And I should see "You must check at least one of the options related to Immigration Crime" error summary
    When I choose to complete "What is the crime you are reporting?" page
# Are there children involved? (A child is anyone under 18 years of age)
    And I select continue
    Then I should see "There is a problem" error message displayed
    And I should see "We need to know if any children are involved in the crime. They may be committing the crime or victims of it. With this information, we can make sure that we handle the case in the right way." error summary
    When I choose to complete "Are there children involved? (A child is anyone under 18 years of age)" page
# When is the crime happening?
    When I choose to select 'Happening now' and enter '51' characters in "When is the crime happening?" page
    And I select continue
    Then I should see "There is a problem" error message displayed
    And I should see "You can't use more than 50 characters for your answer" error summary
    When I choose to select 'Ongoing' and enter '51' characters in "When is the crime happening?" page
    And I select continue
    Then I should see "There is a problem" error message displayed
    And I should see "You can't use more than 50 characters for your answer" error summary
    When I choose to select 'Already happened' and enter '51' characters in "When is the crime happening?" page
    And I select continue
    Then I should see "There is a problem" error message displayed
    And I should see "You can't use more than 50 characters for your answer" error summary
    When I choose to complete "When is the crime happening?" page
# Does the crime involve any vehicles, transport or travel?
    And I choose to complete "Does the crime involve any vehicles, transport or travel?" page
# What is the vehicle type?
    When I choose to complete "What is the vehicle type?" page
# What are the vehicle details?    
    When I complete the 'What are the vehicle details?' fields by entering '51' characters in Make, Model, Colour and Registration number fields
    And I select continue
    Then I should see "There is a problem" error message displayed
    And I should see the following error summary:
      """
      You can't use more than 50 characters for your answer
      You can't use more than 50 characters for your answer
      You can't use more than 50 characters for your answer
      You can't use more than 50 characters for your answer
      """
    When I choose to complete "What are the vehicle details?" page
# What is the boat type? page
    When I choose to complete "What is the boat type?" page
# What are the boat details?
    When I complete the 'What are the boat details?' fields by entering '51' characters in Make, Model, Colour and Registration number fields and leave Country field empty
    And I select continue
    Then I should see "There is a problem" error message displayed
    And I should see the following error summary:
      """
      You can't use more than 50 characters for your answer
      Enter a valid country
      You can't use more than 50 characters for your answer
      You can't use more than 50 characters for your answer
      You can't use more than 50 characters for your answer
      You can't use more than 50 characters for your answer
      """
    When I choose to complete "What are the boat details?" page

    
    # When I choose to complete "What are the train details?" page
    # When I choose to complete "What are the aeroplane details?" page
    # When I choose to complete "Tell us which of the following the crime involves:" page
    # When I choose to complete "Do you know where the crime takes place, took place or will take place?" page
    # When I choose to complete "Do you want to tell us about another location where the crime is taking place?" page
    # When I choose to complete "The Person" page
    # When I choose to complete "What is the person's name?" page
    # When I choose to complete "What is the person's date of birth?" page
    # When I choose to complete "What is the person's approximate age?" page
    # When I choose to complete "What is the person's nationality?" page
    # When I choose to complete "What is the person's place of birth?" page
    # When I choose to complete "What is the person's gender?" page
    # When I choose to complete "What are the person's forms of identification?" page
    # When I choose to complete "Where is the person now?" page
    # When I choose to complete "What is the person's address (UK)?" page
    # When I choose to complete "What type of address is it?" page
    # When I choose to complete "What is the person's contact details (if known)" page
    # When I choose to complete "Do you know if the person has a job?" page
    # When I choose to complete "What type of job or occupation does the person have?" page
    # When I choose to complete "What hours of the day does the person work?" page
    # When I choose to complete "What days does the person work?" page
    # When I choose to complete "Do you know where the person works?" page
    # When I choose to complete "What is the name of the company the person works at?" page
    # When I choose to complete "What is the company's contact details (if known)?" page
    # When I choose to complete "Company Owner" page
    # When I choose to complete "Does the person study?" page
    # When I choose to complete "Do you know the course or the subject of study?" page
    # When I choose to complete "Does the person study in the UK?" page
    # When I choose to complete "What hours of the day does the person study?" page
    # When I choose to complete "What days does the person study?" page
    # When I choose to complete "Do you know where in the UK the person studies?" page
    # When I choose to complete "What is the name of college or university?" page
    # When I choose to complete "What is the institution's address (if known)?" page
    # When I choose to complete "What is the institution's contact details (if known)?" page
    # When I choose to complete "Institution Owner" page
    # When I choose to complete "Does the person own a car or other vehicle?" page
    # When I choose to complete "What is the vehicle type?" page
    # When I choose to complete "What are the vehicle's details?" page
    # When I choose to complete "Please tell us anything else about the person you are reporting that you think we should know" page
    # When I choose to complete "Do you want to tell us about another person who is involved in the same crime?" page
    # When I choose to complete "What is the person's name?" page
    # When I choose to complete "What is the person's date of birth?" page
    # When I choose to complete "What is the person's approximate age?" page
    # When I choose to complete "What is the person's nationality?" page
    # When I choose to complete "What is the person's gender?" page
    # When I choose to complete "What are the person's forms of identification?" page
    # When I choose to complete "The Organisation" page
    # When I choose to complete "What is the company, business or education provider (if known)?" page
    # When I choose to complete "What is the address of the company, business or education provider (if known)?" page
    # When I choose to complete "Enter the company, business or education provider's contact details (if known)" page
    # When I choose to complete "What is the type of company, business or education provider?" page
    # When I choose to complete "Company owner" page
    # When I choose to complete "Please tell us anything else about the company, business or education provider that you think we should know" page
    # When I choose to complete "Do you want to tell us about another company, business or education provider that is involved in the same crime?" page
    # When I choose to complete "Other information" page
    # When I choose to complete "Do you want to report another crime by the same person or business?" page
    # When I choose to complete "Please attach any documents which may help us investigate this crime" page
    # When I choose to complete "About You" page
    # When I choose to complete "Does anyone else know about the crime?" page
    # When I choose to complete "Have you reported the crime before?" page
    # When I choose to complete "How do you know this person/ these people?" page
    # When I choose to complete "Can we act on this information without putting you or others at risk?" page
    # When I choose to complete "Please provide your details." page
    # When I choose to complete "What is your date of birth?" page
    # When I choose to complete "What is your nationality?" page
    # When I choose to complete "What is your gender?" page
    # When I choose to complete "Can we contact you if required, to discuss the information you have provided?" page
    # When I choose to complete "Are you over 18?" page
