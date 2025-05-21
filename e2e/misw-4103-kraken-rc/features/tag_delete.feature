Feature: Tag Delete

@user1 @web @requiresRegisterAndLogin
Scenario: E003 - Eliminar un tag existente y verificar que desaparece del listado.
  Given I navigate to page as loged admin
  And I set the screenshot id to "e003"
  And I wait for 2 seconds
  When I click on the tags menu
  And I wait for 1 seconds
  And I click on the new tag button
  And I wait for 1 seconds
  And I enter tag name "Tag Kraken que sera eliminado"
  And I enter tag description "Este tag será eliminado como parte de la prueba"
  And I click save tag button
  And I wait for 3 seconds
  And I click on the tags menu
  And I wait for 1 seconds
  And I click on the tag named "Tag Kraken que sera eliminado"
  And I wait for 1 seconds
  And I click delete tag button
  And I confirm delete tag
  And I wait for 3 seconds
  Then I should not see the tag "Tag Kraken que sera eliminado" in the tag list