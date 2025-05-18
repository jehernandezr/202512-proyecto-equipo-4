Feature: Create a draft Post with Faker pseudorandom data
  As an author
  I want to create a post in Ghost and leave it as draft
  So that I can edit or publish it later

  @user1 @web @requiresRegisterAndLogin
  Scenario: E008.1 - Como autor creo un draft post with string title
    Given I navigate to page as loged admin
    When I click on new post button
    And I enter post title "$string_1"
    And I enter post body "<BODY_TEXT_POST>"
    And I click on back to posts
    Then I should see that the post title is "$$string_1" and status is Draft

  #Scenario: E008.2 - Como autor creo un draft post with URL title
    When I click on new post button
    And I enter post title "$url_1"
    And I enter post body "<BODY_TEXT_POST>"
    And I click on back to posts
    Then I should see that the post title is "$$url_1" and status is Draft

  #Scenario: E008.3 - Como autor creo un draft post with number title
    When I click on new post button
    And I enter post title "$number_1"
    And I enter post body "<BODY_TEXT_POST>"
    And I click on back to posts
    Then I should see that the post title is "$$number_1" and status is Draft

  #Scenario: E008.4 - Como autor creo un draft post with date title
    When I click on new post button
    And I enter post title "$date_1"
    And I enter post body "<BODY_TEXT_POST>"
    And I click on back to posts
    Then I should see that the post title is "$$date_1" and status is Draft
