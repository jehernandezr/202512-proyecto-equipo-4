Feature: Edit a draft Post

  @user1 @web
  Scenario: Como autor edito un draft post
    Given I navigate to page "http://localhost:2368/ghost"
    And I enter email "<USERNAME>"
    And I enter password "<PASSWORD>"
    And I click on sign in button
    And I wait for 1 seconds
    Then I click on posts menu
    And I wait for 1 seconds
    And I click on edit button of the first post
    And I wait for 1 seconds
    And I edit post title "Title Post [edited1]"
    And I edit post body "Body Post [edited1]"
    And I wait for 1 seconds
    And I go to posts page
    And I wait for 3 seconds

