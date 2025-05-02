Feature: Delete a published Post
  As an author
  I want to delete a published post
  So that I can remove it from my site

  @user1 @web
  Scenario: E007 - Como autor borro un published post
    Given I navigate to page "<GHOST_URL>"
    And I login to Ghost with user "<USERNAME>" and password "<PASSWORD>"
    And I wait for 1 seconds
    And I create and publish a post with title "<TITLE_DELETE_PUBLISHED_POST>" and body "<BODY_TEXT_POST>"
    And I wait for 1 seconds
    And I right click on the published post with title "<TITLE_DELETE_PUBLISHED_POST>"
    And I wait for 1 seconds
    And I click on delete option button
    And I wait for 1 seconds
    And I click on delete to confirm
    Then I should not see the published post with title "<TITLE_DELETE_PUBLISHED_POST>"
