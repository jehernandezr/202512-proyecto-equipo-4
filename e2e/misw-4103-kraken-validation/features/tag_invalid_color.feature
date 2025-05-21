Feature: Tag Invalid Color

  @user1 @web @requiresRegisterAndLogin
  Scenario: E005.2 - Crear tag con color inválido (5 caracteres) y verificar mensaje de error
    Given I navigate to page as loged admin
    And I wait for 2 seconds
    When I click on the tags menu
    And I wait for 1 seconds
    And I click on the new tag button
    And I wait for 1 seconds
    And I enter tag name "Tag con color #1234"
    And I enter tag color "1234"
    And I click save tag button
    And I wait for 2 seconds
    Then I should see the invalid tag color error
