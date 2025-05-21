Feature: Tag Delete

  @user1 @web @requiresRegisterAndLogin
  Scenario: E003.3 - Crear y eliminar 2 tags con Mockaroo
    Given I navigate to page as loged admin
    And I wait for 2 seconds
    When I create 2 tags from Mockaroo fixture
    And I wait for 2 seconds
    And I delete created tags from Mockaroo fixture
    Then I should not see the created tags in the tag list
