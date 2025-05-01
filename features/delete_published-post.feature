Feature: Delete a published Post
  As a user I want to create and publish a

  @user1 @web
  Scenario: Como autor borro un published post
    Given I navigate to page "http://localhost:2368/ghost"
    And I enter email "<USERNAME>"
    And I enter password "<PASSWORD>"
    And I click on sign in button
    And I wait for 1 seconds
    When I click on posts menu
    And I wait for 1 seconds
    And I click on analytics button of the first post
    And I wait for 1 seconds
    And I click on actions button
    And I wait for 1 seconds
    And I click on delete post option from actions button
    And I wait for 1 seconds
    And I click on delete button
    And I wait for 3 seconds

