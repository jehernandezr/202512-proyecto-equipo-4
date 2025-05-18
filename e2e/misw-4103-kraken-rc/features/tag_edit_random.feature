Feature: Tag Edit

  @user1 @web @requiresRegisterAndLogin
  Scenario: E002.4 - Editar tag con datos generados random
    Given I navigate to page as loged admin
    And I wait for 2 seconds
    When I click on the tags menu
    And I click on the new tag button
    And I enter tag name "Tag para E002.4"
    And I enter tag color "ff6600"
    And I enter tag slug "tag-e002-4"
    And I enter tag description "Tag creado para edición con datos random"
    And I click save tag button
    And I update tag fields with random values
    And I click save tag button
    Then I should see the updated tag in the tag list
