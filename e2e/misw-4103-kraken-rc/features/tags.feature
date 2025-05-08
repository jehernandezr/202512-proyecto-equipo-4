Feature: Tags

@user1 @web @requiresRegisterAndLogin
Scenario: E001 - Crear un nuevo tag desde la vista de administración.
  Given I navigate to page as loged admin
  And I set the screenshot id to "e001"
  And I wait for 2 seconds
  When I click on the tags menu
  And I wait for 2 seconds
  And I click on the new tag button
  And I wait for 1 seconds
  And I enter tag name "Tag Kraken"
  And I enter tag color "ff6600"
  And I enter tag slug "tag-kraken"
  And I enter tag description "Este es un tag creado con Kraken"
  And I click save tag button
  And I wait for 3 seconds
  Then I should see the tag "Tag Kraken" in the tag list

@user2 @web @requiresRegisterAndLogin
Scenario: E002 - Editar el nombre, color y descripción de un tag previamente creado. 
  Given I navigate to page as loged admin
  And I set the screenshot id to "e002"
  And I wait for 2 seconds
  When I click on the tags menu
  And I wait for 2 seconds
  And I click on the new tag button
  And I wait for 1 seconds
  And I enter tag name "Tag Kraken Temp"
  And I enter tag description "Temporal para edición"
  And I click save tag button
  And I wait for 3 seconds
  And I click on the tags menu
  And I wait for 1 seconds
  And I click on the tag named "Tag Kraken Temp"
  And I wait for 1 seconds
  And I enter tag name "Tag Kraken Editado"
  And I enter tag color "336699"
  And I enter tag description "Descripción actualizada del tag editado"
  And I click save tag button
  And I wait for 3 seconds
  Then I should see the tag "Tag Kraken Editado" in the tag list

@user3 @web @requiresRegisterAndLogin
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

@user4 @web @requiresRegisterAndLogin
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

@user5 @web @requiresRegisterAndLogin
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
  