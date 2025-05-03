Feature: Delete a draft Post
  As an author
  I want to delete a draft post
  So that I can remove it from my site

  @user1 @web
  Scenario: E008 - Como autor borro un draft post
    Given I navigate to page "<GHOST_URL>"
    And I login to Ghost with user "<USERNAME>" and password "<PASSWORD>"
    And I wait for 1 seconds
    And I create a draft post with title "<TITLE_DELETE_DRAFT_POST>" and body "<BODY_TEXT_POST>"
    And I wait for 1 seconds
    When I right click on the draft post with title "<TITLE_DELETE_DRAFT_POST>"
    And I wait for 1 seconds
    And I click on delete option button
    And I wait for 1 seconds
    And I click on delete to confirm
    Then I should not see the draft post with title "<TITLE_DELETE_DRAFT_POST>"
