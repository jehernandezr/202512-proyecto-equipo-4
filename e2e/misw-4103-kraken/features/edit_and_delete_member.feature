Feature: Edit a Member and Delete

  @user1 @web @requiresRegisterAndLogin
  Scenario: E016 - Editar la informacion de un Miembro luego de tener +1 miembro creado y eliminarlo finalmente
    Given I navigate to page as loged admin
    And I wait for 1 seconds
    And I have a member with name "<MEMBER_NAME>" and email "<MEMBER_EMAIL>"

