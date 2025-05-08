Feature: Create a draft Post
  As an author
  I want to create a post in Ghost and leave it as draft
  So that I can edit or publish it later

  @user1 @web
  Scenario: E007 - Como autor creo un draft post
    Given I navigate to page2 "<GHOST_URL>"
    Given I login to Ghost with user2 "<USERNAME>" and password "<PASSWORD>"
    And I set the screenshot id to "e007"
    When I click on new post button
    And I enter post title "<TITLE_DRAFT_POST>"
    And I enter post body "<BODY_TEXT_POST>"
    And I click on back to posts
    Then I should see that the post title is "<TITLE_DRAFT_POST>" and status is Draft
