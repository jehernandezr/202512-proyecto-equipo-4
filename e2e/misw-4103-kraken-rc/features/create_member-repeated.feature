Feature: Create a Member Validations

  @user1 @web @requiresRegisterAndLogin
  Scenario: E014 - Intentar Crear un nuevo Miembro con correo repetido luego de logearse
    Given I navigate to page as loged admin
    And I set the screenshot id to "e014"
    And I wait for 1 seconds
    And I have a member with name "<MEMBER_NAME>" and email "<MEMBER_EMAIL>"
    When I click on the create new member button
    And I Write the memer name "<MEMBER_NAME>" and email "<MEMBER_EMAIL>"
    And I click on the save button
    And I wait for 1 seconds
    Then I should see the error message for the email "Member already exists."
    And I should see be able to change the email and create a new member
    

