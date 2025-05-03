Feature: Edit a published Post
  As an author
  I want to edit a published post
  So that I can update it for the users

  @user1 @web
  Scenario: E010 - Como autor edito y republico un published post
    Given I navigate to page "<GHOST_URL>"
    And I login to Ghost with user "<USERNAME>" and password "<PASSWORD>"
    And I wait for 1 seconds
    And I create and publish a post with title "<TITLE_NEW_POST>" and body "<BODY_TEXT_POST>"
    And I wait for 1 seconds
    And I click on analytics button of the first post
    And I wait for 1 seconds
    And I click on actions button
    And I wait for 1 seconds
    When I click on edit post option from actions button
    And I wait for 1 seconds
    And I edit post title "<TITLE_EDIT_PUBLISHED_POST>"
    And I edit post body "<BODY_EDIT_TEXT_POST>"
    And I wait for 1 seconds
    And I click on update button
    And I wait for 1 seconds
    And I go to posts page
    And I wait for 1 seconds
    Then I should see that the post title is "<TITLE_EDIT_PUBLISHED_POST>" and status is Published
