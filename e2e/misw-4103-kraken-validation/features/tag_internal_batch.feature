Feature: Tag Internal New

  @user1 @web @requiresRegisterAndLogin
  Scenario: E004.6 - Crear lote de 3 tags internos válidos desde Mockaroo
    Given I navigate to page as loged admin
    And I wait for 2 seconds
    When I create 3 tags from Mockaroo fixture
    Then I should see all internal tags from Mockaroo fixture in the tag list
