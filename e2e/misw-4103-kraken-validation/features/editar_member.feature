Feature: Edit a Member

  @user1 @web @requiresRegisterAndLogin
  Scenario: E015 - Editar la informacion de un Miembro luego de tener +1 miembro creado haciendo filtro por el nombre
    Given I navigate to page as loged admin
    And I set the screenshot id to "e015"
    And I wait for 1 seconds
    And I have a member with name "<MEMBER_NAME>" and email "<MEMBER_EMAIL>"
    When I want to edit the member with email "<MEMBER_EMAIL>"
    And I wait for 1 seconds
    And I change the member name to "<MEMBER_NAME_EDITED>"
    And I click on the save button
    Then I should see name "<MEMBER_NAME_EDITED>" and email "<MEMBER_EMAIL>" in the members list

