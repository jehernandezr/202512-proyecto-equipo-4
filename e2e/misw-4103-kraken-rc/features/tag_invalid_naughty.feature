Feature: Tag Invalid Color

  @user1 @web @requiresRegisterAndLogin
  Scenario Outline: E005.6 - Crear tag con color malformado
    Given I navigate to page as loged admin
    And I wait for 2 seconds
    When I click on the tags menu
    And I click on the new tag button
    And I enter tag name "<name>"
    And I enter tag color "<color>"
    And I enter tag slug "<slug>"
    And I click save tag button
    Then I should see the invalid tag color error

    Examples:
      | name                 | color     | slug                   |
      | Tag ! | !!!!!!   | tag-color-1        |
      | Tag "    | """"""    | tag-color-2 |
      | Tag ··     | ······  | tag-color-3   |
      | Tag $     | $$$$$$  | tag-color-4   |
