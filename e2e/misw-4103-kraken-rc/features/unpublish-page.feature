Feature: Unpublish page
  As an author
  I want to unpublish page in Ghost and leave it as draft
  So that I can edit or publish it again

  @user1 @web @requiresRegisterAndLogin
  Scenario: E020 - Quitar publicacion a una pagina publicada y moverse al estado Draft
    Given I navigate to page as loged admin
    And I wait for 1 seconds
    And I navigate to page "<PUBLISHED_PAGES_URL>"
    And I wait for 1 seconds
    And I click on the page titled "<PUBLISHED_PAGE_TITLE>"
    And I wait for 5 seconds
    And I click the Unpublish button
    And I wait for 5 seconds
    And I click the Revert to Draft button
    And I wait for 5 seconds
    And I navigate to page "<PAGES_URL>"
    And I wait for 5 seconds
    Then I should see on the page titled "<PUBLISHED_PAGE_TITLE>" with "Draft" status