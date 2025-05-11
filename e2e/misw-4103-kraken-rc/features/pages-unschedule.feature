Feature: Unschedule Page
  As an author
  I want to unschedule a page in Ghost and leave it as draft
  So that I can edit or publish it later

  @user1 @web @requiresRegisterAndLogin
  Scenario: E021 - Desagendar pagina y moverse al estado Draft
    Given I navigate to page as loged admin
    And I wait for 1 seconds 
    And I set the screenshot id to "e021"   
    When I go to pages module
    And I wait for 1 seconds
    And I click new page button
    And I wait for 1 seconds
    And I write "SCHEDULED_PAGE_TITLE" in the title field
    And I wait for 1 seconds
    And I click the publish button
    And I wait for 1 seconds  
    And I click the publish setting button
    And I wait for 1 seconds
    And I click the schedule for later label
    And I wait for 1 seconds
    And I click the continue final review button
    And I wait for 1 seconds
    And I click the confirm publish button
    And I wait for 1 seconds
    And I click the close publish flow button
    And I wait for 1 seconds
    And I click on the page titled "SCHEDULED_PAGE_TITLE"
    And I wait for 1 seconds
    And I click the Unschedule button
    And I wait for 1 seconds
    And I click the Revert to Draft button
    And I wait for 1 seconds
    And I go to pages module
    And I wait for 1 seconds
    Then I should see the page titled "SCHEDULED_PAGE_TITLE" with "Draft" status