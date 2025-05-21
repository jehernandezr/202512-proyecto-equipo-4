Feature: Tag Internal New

@user1 @web @requiresRegisterAndLogin
Scenario: E004 - Crear un tag interno (nombre inicia con `#`) y verificar que se guarde.
  Given I navigate to page as loged admin
  And I set the screenshot id to "e004"
  And I wait for 2 seconds
  When I click on the tags menu
  And I wait for 1 seconds
  And I click on the new tag button
  And I wait for 1 seconds
  And I enter tag name "#Interno Kraken"
  And I enter tag description "Este es un tag interno creado con Kraken"
  And I click save tag button
  And I wait for 3 seconds
  And I click on the tags menu
  And I go to the internal tags section
  Then I should see the internal tag "#Interno Kraken" in the tag list