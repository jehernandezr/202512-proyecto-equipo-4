Feature: Unpublish page
  As an author
  I want to unpublish page in Ghost and leave it as draft
  So that I can edit or publish it again

  @user1 @web @requiresRegisterAndLogin
  Scenario: E020 - Quitar publicacion a una pagina publicada y moverse al estado Draft
    Given I navigate to page as loged admin
    And I wait for 1 seconds
    And I set the screenshot id to "e020"
    When I go to pages module
    And I wait for 1 seconds
    And I click new page button
    And I wait for 1 seconds
    And I write "PUBLISHED_PAGE_TITLE" in the title field
    And I wait for 1 seconds
    And I click the publish button
    And I wait for 1 seconds
    And I click the continue final review button
    And I wait for 1 seconds
    And I click the confirm publish button
    And I wait for 1 seconds
    And I click the close publish flow button
    And I wait for 1 seconds
    And I click on the page titled "PUBLISHED_PAGE_TITLE"
    And I wait for 1 seconds
    And I click the Unpublish button
    And I wait for 1 seconds
    And I click the Revert to Draft button
    And I wait for 1 seconds
    And I go to pages module
    And I wait for 1 seconds
    Then I should see the page titled "PUBLISHED_PAGE_TITLE" with "Draft" status