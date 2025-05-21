Feature: Tag Public New

  @user1 @web @requiresRegisterAndLogin
  Scenario: E001.2 - Crear tag sin nombre
    Given I navigate to page as loged admin
    When I click on the tags menu
    And I click on the new tag button
    And I enter tag name ""
    And I enter tag color "ff6600"
    And I enter random tag slug
    And I enter random tag description
    And I click save tag button
    And I wait for 2 seconds
    Then I should see the tag name required error
