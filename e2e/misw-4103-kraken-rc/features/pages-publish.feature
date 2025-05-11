Feature: Publish page
  As an author
  I want to publish a page in Ghost

  @user1 @web @requiresRegisterAndLogin
  Scenario: E018 - Publicar una pagina y verificar su estado en el listado de paginas como Published
    Given I navigate to page as loged admin
    And I wait for 1 seconds
    And I set the screenshot id to "e018"
    When I go to pages module
    And I wait for 1 seconds
    And I click new page button
    And I wait for 1 seconds
    And I write "PUBLISHED_PAGE_TITLE" in the title field
    And I wait for 1 seconds
    And I click the publish button
    And I wait for 1 seconds
    And I take a screenshot
    And I wait for 1 seconds
    And I click the continue final review button
    And I wait for 1 seconds
    And I click the confirm publish button
    And I wait for 1 seconds
    And I click the close publish flow button
    And I wait for 1 seconds
    Then I should see the page titled "PUBLISHED_PAGE_TITLE" with "Published" status