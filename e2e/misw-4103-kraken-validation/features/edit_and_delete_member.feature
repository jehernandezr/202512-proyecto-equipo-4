Feature: Edit a Member and Delete

  @user1 @web @requiresRegisterAndLogin
  Scenario: E016 - Editar la informacion de un Miembro luego de tener +1 miembro creado y eliminarlo finalmente
    Given I navigate to page as loged admin
    And I set the screenshot id to "e016"
    And I wait for 1 seconds
    And I have a member with name "<MEMBER_NAME>" and email "<MEMBER_EMAIL>"
    And I have a member with name "<MEMBER_NAME_2>" and email "<MEMBER_EMAIL_2>"
    When I want to edit the member with email "<MEMBER_EMAIL>"
    And I wait for 1 seconds
    And I change the member name to "<MEMBER_NAME_EDITED>"
    And I click on the save button
    And I wait for 1 seconds
    And I click on the settings button of the member
    And I delete the member
    And I wait for 1 seconds
    Then I should not see the member with name "<MEMBER_NAME_EDITED>" and email "<MEMBER_EMAIL>" in the members list

