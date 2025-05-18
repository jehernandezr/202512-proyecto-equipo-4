Feature: Tag Edit

  @user1 @web @requiresRegisterAndLogin
  Scenario: E002.6 - Editar tag y cambiar slug a uno que ya existe
    Given I navigate to page as loged admin
    And I wait for 2 seconds
    When I click on the tags menu
    And I click on the new tag button
    And I enter tag name "Tag Base E002.6"
    And I enter tag color "ff6600"
    And I enter tag slug "duplicated-slug"
    And I enter tag description "Este es el tag original con el slug base"
    And I click save tag button
    And I wait for 2 seconds
    And I click on the tags menu
    And I click on the new tag button
    And I enter tag name "Tag Editado E002.6"
    And I enter tag color "ff6600"
    And I enter tag slug "tag-editado-e002-6"
    And I enter tag description "Tag que vamos a editar luego"
    And I click save tag button
    And I enter tag slug "duplicated-slug"
    And I click save tag button
    And I wait for 2 seconds
    Then I should see two tags with slug prefix "duplicated-slug"
