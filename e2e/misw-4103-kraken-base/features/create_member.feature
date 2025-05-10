Feature: Create a Member

  @user1 @web @requiresRegisterAndLogin
  Scenario: E013 - Intentar Crear un nuevo Miembro por primera vez luego de logearse
    Given I navigate to page as loged admin
    And I set the screenshot id to "e013"
    And I wait for 1 seconds
    When I click on the members menu
    And I wait for 1 seconds
    And I click on the create new member button
    And I Write the memer name "<MEMBER_NAME>" and email "<MEMBER_EMAIL>"
    And I click on the save button
    And I wait for 1 seconds
    Then I should see the member created date
    And I should see name "<MEMBER_NAME>" and email "<MEMBER_EMAIL>" in the members list
