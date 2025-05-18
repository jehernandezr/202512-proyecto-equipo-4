Feature: Tag Invalid Color

  @user1 @web @requiresRegisterAndLogin
  Scenario Outline: E005.4 - Crear tag con color no hexadecimal (nombre de color)
    Given I navigate to page as loged admin
    And I wait for 2 seconds
    When I click on the tags menu
    And I wait for 1 seconds
    And I click on the new tag button
    And I wait for 1 seconds
    And I enter tag name "Color inválido outline"
    And I enter tag color "<color>"
    And I click save tag button
    And I wait for 2 seconds
    Then I should see the invalid tag color error

    Examples:
      | color     |
      | rojo      |
      | azul      |
      | green     |
      | blanco    |
