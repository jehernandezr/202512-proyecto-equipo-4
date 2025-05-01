Feature: Delete a published Post
  As an author
  I want to delete a published post
  So that I can remove it from my site

  @user1 @web
  Scenario: Como autor borro un published post
    Given I navigate to page "<GHOST_URL>"
    And I login to Ghost with user "<USERNAME>" and password "<PASSWORD>"
    And I wait for 1 seconds
    And I create and publish a post with title "<TITLEDELETEPOST>" and body "<BODYTEXTPOST>"
    And I right click on the published post with title "<TITLEDELETEPOST>"
    And I wait for 1 seconds
    And I click on delete option button
    And I wait for 1 seconds
    And I click on delte to confirm
