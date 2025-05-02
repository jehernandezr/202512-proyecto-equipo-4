Feature: Create a draft Post
  As an author
  I want to create a post in Ghost and leave it as draft
  So that I can edit or publish it later

  @user1 @web
  Scenario: E005 - Como autor creo un draft post
    Given I navigate to page "<GHOST_URL>"
    And I login to Ghost with user "<USERNAME>" and password "<PASSWORD>"
    And I wait for 1 seconds
    When I click on new post button
    And I wait for 1 seconds
    And I enter post title "<TITLE_DRAFT_POST>"
    And I enter post body "<BODY_TEXT_POST>"
    And I wait for 1 seconds
    And I click on back to posts
    And I wait for 1 seconds
    Then I should see that the post title is "<TITLE_DRAFT_POST>" and status is Draft
