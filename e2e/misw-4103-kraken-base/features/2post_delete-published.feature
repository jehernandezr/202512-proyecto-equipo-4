Feature: Delete a published Post
  As an author
  I want to delete a published post
  So that I can remove it from my site

  @user1 @web
  Scenario: E009 - Como autor borro un published post
    Given I navigate to page "<GHOST_URL>"
    Given I login to Ghost with user "<equipo-4@email.com>" and password ""<Uniandes123.>
    And I set the screenshot id to "e009"
    And I create and publish a post with title "<TITLE_DELETE_PUBLISHED_POST>" and body "<BODY_TEXT_POST>"
    When I right click on the published post with title "<TITLE_DELETE_PUBLISHED_POST>"
    And I click on delete option button
    And I click on delete to confirm
    Then I should not see the published post with title "<TITLE_DELETE_PUBLISHED_POST>"
