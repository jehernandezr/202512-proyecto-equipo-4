Feature: Create a Draft Page
  As an author
  I want to create a page in Ghost and leave it as draft
  So that I can edit or publish it later

  @user1 @web @requiresRegisterAndLogin
  Scenario: E016 - Como autor creo una página en draft
    Given I navigate to page as loged admin
    And I wait for 1 seconds
    When I click on new page button
    And I wait for 1 seconds
    And I enter page title "<TITLE_DRAFT_PAGE>"
    And I enter page body "<BODY_TEXT_PAGE>"
    And I wait for 1 seconds
    And I click on back to pages
    And I wait for 1 seconds
    Then I should see that the page title is "<TITLE_DRAFT_PAGE>" and status is Draft

  @user1 @web @requiresRegisterAndLogin
  Scenario: E017 - Como autor creo una página para publicar
    Given I navigate to page as loged admin
    And I wait for 1 seconds
    When I click on new page button
    And I wait for 1 seconds
    And I enter page title "<TITLE_PUBLISHED_PAGE>"
    And I enter page body "<BODY_TEXT_PAGE>"
    And I wait for 1 seconds
    And I click on publish button
    And I wait for 1 seconds
    And I click on continue on publish configuration
    And I wait for 1 seconds
    And I confirm publish page
    And I wait for 1 seconds
    And I close confirmation modal
    And I wait for 1 seconds
    Then I should see that the page title is "<TITLE_PUBLISHED_PAGE>" and status is Published
  
  @user1 @web @requiresRegisterAndLogin
  Scenario: E018 - Como autor creo una página para publicar después
    Given I navigate to page as loged admin
    And I wait for 1 seconds
    When I click on new page button
    And I wait for 1 seconds
    And I enter page title "<TITLE_SCHEADULED_PAGE>"
    And I enter page body "<BODY_TEXT_PAGE>"
    And I wait for 1 seconds
    And I click on publish button
    And I wait for 1 seconds
    And I click on scheadule for later
    And I wait for 1 seconds
    And I click on continue on publish configuration
    And I wait for 1 seconds
    And I confirm publish page on given date
    And I wait for 1 seconds
    And I close confirmation modal
    And I wait for 1 seconds
    Then I should see that the page title is "<TITLE_SCHEADULED_PAGE>" and status is Scheaduled

  @user1 @web @requiresRegisterAndLogin
  Scenario: E019 - Como autor quiero retirar una página publicada
    Given I navigate to page as loged admin
    And I wait for 1 seconds
    When I click on pages button
    And I wait for 1 seconds
    And I click on a published page
    And I wait for 1 seconds
    And I click on unplublish button
    And I wait for 1 seconds
    And I confirm unpublish page
    And I wait for 1 seconds
    And I click on back to pages
    Then I should see that the page title is "<TITLE_DRAFT_PAGE>" and status is Draft

  @user1 @web @requiresRegisterAndLogin
  Scenario: E020 - Como autor quiero retirar una página publicada para después
    Given I navigate to page as loged admin
    And I wait for 1 seconds
    When I click on pages button
    And I wait for 1 seconds
    And I click on a scheaduled page
    And I wait for 1 seconds
    And I click on unscheadule button
    And I wait for 1 seconds
    And I confirm unscheadule page
    And I wait for 1 seconds
    And I click on back to pages
    Then I should see that the page title is "<TITLE_DRAFT_PAGE>" and status is Draft