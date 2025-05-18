Feature: Tag Internal

  @user1 @web @requiresRegisterAndLogin
  Scenario: E004.2 - Crear tag con slug pseudoaleatorio con símbolos y verificar sanitización
    Given I navigate to page as loged admin
    And I wait for 2 seconds
    When I create an internal tag with a slug containing symbols
    Then I should see that the slug of the internal tag is sanitized
