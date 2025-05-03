Feature: Create and Publish a new Post
  As an author
  I want to create and publish a post in Ghost
  So that it appears publicly on my site

  @user1 @web
  Scenario: E006 - Como autor creo un nuevo post y lo publico
    Given I navigate to page "<GHOST_URL>"
    And I login to Ghost with user "<USERNAME>" and password "<PASSWORD>"
    When I click on new post button
    And I wait for 1 seconds
    And I enter post title "<TITLE_NEW_POST>"
    And I enter post body "<BODY_TEXT_POST>"
    And I click on publish button
    And I wait for 1 seconds
    And I click on continue to review
    And I wait for 1 seconds
    And I confirm publish post
    And I wait for 1 seconds
    And I close publish panel
    And I wait for 1 seconds
    Then I should see that the post title is "<TITLE_NEW_POST>" and status is Published
