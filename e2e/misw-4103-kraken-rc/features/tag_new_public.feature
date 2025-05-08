Feature: Tag Public New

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