Feature: Tag Public New

  @user1 @web @requiresRegisterAndLogin
  Scenario: E001.6 - Crear 3 tags válidos en lote desde Mockaroo
    Given I navigate to page as loged admin
    And I wait for 2 seconds
    When I create tags from Mockaroo fixture
    Then I should see all tags from Mockaroo fixture in the tag list