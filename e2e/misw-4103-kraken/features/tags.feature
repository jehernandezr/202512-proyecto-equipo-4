Feature: Tags

@user1 @web
Scenario: Como administrador quiero crear un nuevo tag
  Given I navigate to page "<GHOST_URL>"
  And I login to Ghost with user "<USERNAME>" and password "<PASSWORD>"
  And I wait for 2 seconds
