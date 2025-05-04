Feature: Unschedule Page
  As an author
  I want to unschedule a page in Ghost and leave it as draft
  So that I can edit or publish it later

  @user1 @web @requiresRegisterAndLogin
  Scenario: E020 - Como autor quiero retirar una página publicada para después
    Given I navigate to page as loged admin
    And I wait for 1 seconds
    And I navigate to page "<SCHEDULED_PAGES_URL>"
    And I wait for 1 seconds
    And I click on the page titled "<SCHEDULED_PAGE_TITLE>"
    And I wait for 5 seconds
    And I click the Unschedule button
    And I wait for 5 seconds
    And I click the Revert to Draft button
    And I wait for 5 seconds
    And I navigate to page "<PAGES_URL>"
    And I wait for 5 seconds
    Then I should see on the page titled "<SCHEDULED_PAGE_TITLE>" with "Draft" status