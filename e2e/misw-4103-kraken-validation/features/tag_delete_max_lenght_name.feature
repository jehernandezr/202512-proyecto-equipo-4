Feature: Tag Delete

  @user1 @web @requiresRegisterAndLogin
  Scenario: E003.6 - Eliminar tag con nombre largo (191 caracteres, el maximo permitido)
    Given I navigate to page as loged admin
    And I wait for 2 seconds
    When I create a tag with 191 characters in the name
    And I delete the long-named tag
    Then I should not see the long-named tag in the tag list
