Feature: Tags

@user1 @web
Scenario: E001 - Crear un nuevo tag desde la vista de administración.
  Given I navigate to page "<GHOST_URL>"
  And I login to Ghost with user "<USERNAME>" and password "<PASSWORD>"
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

@user2 @web
Scenario: E002 - Editar el nombre, color y descripción de un tag previamente creado. 
  Given I navigate to page "<GHOST_URL>"
  And I login to Ghost with user "<USERNAME>" and password "<PASSWORD>"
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

@user3 @web
Scenario: E003 - Eliminar un tag existente y verificar que desaparece del listado.
  Given I navigate to page "<GHOST_URL>"
  And I login to Ghost with user "<USERNAME>" and password "<PASSWORD>"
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

