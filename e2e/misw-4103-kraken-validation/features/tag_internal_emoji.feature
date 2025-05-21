Feature: Tag Internal New

  @user1 @web @requiresRegisterAndLogin
  Scenario Outline: E004.4 - Crear tag interno con emoji en el nombre
    Given I navigate to page as loged admin
    And I wait for 2 seconds
    When I click on the tags menu
    And I wait for 1 seconds
    And I click on the new tag button
    And I wait for 1 seconds
    And I enter tag name "<name>"
    And I enter tag description "<description>"
    And I enter tag color "<color>"
    And I enter tag slug "<slug>"
    And I click save tag button
    And I wait for 3 seconds
    And I click on the tags menu
    And I go to the internal tags section
    Then I should see the internal tag with slug "<slug>" in the list

    Examples:
      | name               | slug              | color  | description                  |
      | #🔥 Interno Emoji  | interno-emoji-1   | ff6600 | Tag con emoji de fuego       |
      | #🧠 Prueba Kraken  | interno-emoji-2   | 00cc66 | Tag con emoji de cerebro     |
