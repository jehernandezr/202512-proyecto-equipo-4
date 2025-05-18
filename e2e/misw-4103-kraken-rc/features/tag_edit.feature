Feature: Tag Edit

  @user1 @web @requiresRegisterAndLogin
  Scenario: E002.2 - Editar y agregar emoji al nombre del tag
    Given I navigate to page as loged admin
    And I wait for 2 seconds
    When I click on the tags menu
    And I click on the new tag button
    And I enter tag name "Tag para E002.2"
    And I enter tag color "ff6600"
    And I enter tag slug "tag-e002-2"
    And I enter tag description "Tag creado para probar edición con emoji"
    And I click save tag button
    And I wait for 2 seconds
    And I enter tag name "Tag para E002.2 🐙"
    And I click save tag button
    Then I should see the tag "Tag para E002.2 🐙" in the tag list