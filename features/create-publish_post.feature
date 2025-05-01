Feature: Create and Publish a new Post
  As an author
  I want to create and publish a post in Ghost
  So that it appears publicly on my site

  @user1 @web
  Scenario: Como autor creo un nuevo post y lo publico
    Given I navigate to page "http://localhost:2368/ghost"
    And I enter email "<USERNAME>"
    And I enter password "<PASSWORD>"
    And I click on sign in button
    And I wait for 1 seconds
    When I click on new post button
    And I wait for 1 seconds
    And I enter post title "<TITLEPOST>"
    And I enter post body "BODYTEXTPOST"
    And I click on publish button
    And I wait for 1 seconds
    And I click on continue to review
    And I wait for 1 seconds
    And I confirm publish post
    And I wait for 1 seconds
    And I close publish panel
    And I wait for 1 seconds
    Then I should see post with title "<TITLEPOST>"
