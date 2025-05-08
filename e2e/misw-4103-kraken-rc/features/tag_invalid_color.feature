Feature: Tag Invalid Color

@user1 @web @requiresRegisterAndLogin
Scenario: E005 - Crear un tag con color inválido (no hex) y verificar mensaje de error.
  Given I navigate to page as loged admin
  And I set the screenshot id to "e005"
  And I wait for 2 seconds
  When I click on the tags menu
  And I wait for 1 seconds
  And I click on the new tag button
  And I wait for 1 seconds
  And I enter tag name "Tag con color inválido"
  And I enter tag color "ZZZZZZ"
  And I click save tag button
  And I wait for 2 seconds
  Then I should see the invalid tag color error
  