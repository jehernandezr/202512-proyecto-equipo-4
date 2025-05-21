Feature: Tag Edit

@user1 @web @requiresRegisterAndLogin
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