Feature: Create a draft Post

  @user1 @web
  Scenario: Como autor creo un draft post
    Given I navigate to page "http://localhost:2368/ghost"
    And I enter email "<USERNAME>"
    And I enter password "<PASSWORD>"
    And I click on sign in button
    And I wait for 1 seconds
    Then I click on new post button
    And I wait for 1 seconds
    And I enter post title "Title Post [entered-draft]"
    And I enter post body "Body Post [entered-draft]"
    And I wait for 1 seconds
    And I go to posts page
    And I wait for 3 seconds