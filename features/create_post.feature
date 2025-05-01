Feature: Crear un post

  @user1 @web
  Scenario: Como autor quiero crear un nuevo post para publicarlo en el sitio
    Given I navigate to page "http://localhost:2368/ghost"
    And I enter email "<USERNAME>"
    And I enter password "<PASSWORD>"
    And I click sign in button
    And I wait for 1 seconds
    Then I click new post button
    And I wait for 1 seconds
    And I enter post title "Test Title Post"
    And I wait for 1 seconds
    And I enter post body "Test Body Text Post"
    And I click publish button
    And I click continue to review
    And I confirm publish post
    And I close publish panel
    And I wait for 1 seconds

    