Feature: Tag Delete

  @user1 @web @requiresRegisterAndLogin
  Scenario: E003.1 - Eliminar tag existente
    Given I navigate to page as loged admin
    And I wait for 2 seconds
    When I click on the tags menu
    And I click on the new tag button
    And I enter tag name "Tag para E003.1"
    And I enter tag color "ff6600"
    And I enter tag slug "tag-e003-1"
    And I enter tag description "Tag creado para probar eliminación"
    And I click save tag button
    And I wait for 2 seconds
    And I click on the tags menu
    And I click on the tag named "Tag para E003.1"
    And I click delete tag button
    And I confirm delete tag
    And I wait for 2 seconds
    Then I should not see the tag "Tag para E003.1" in the tag list
