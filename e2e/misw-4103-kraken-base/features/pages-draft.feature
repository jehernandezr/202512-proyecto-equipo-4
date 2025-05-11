Feature: Create draft
  As an author
  I want to create a page in Ghost and leave it as draft
  So that I can edit or publish it later

  @user1 @web @requiresRegisterAndLogin
  Scenario: E017 - Crear una pagina en draft y verificar su estado en el listado de paginas como Draft
    Given I navigate to page as loged admin
    And I set the screenshot id to "e017"
    And I wait for 1 seconds
    When I go to pages module
    And I wait for 1 seconds
    And I click new page button
    And I wait for 1 seconds
    And I write "DRAFT_PAGE_TITLE" in the title field
    And I wait for 2 seconds
    And I go back to the pages list
    And I wait for 1 seconds
    Then I should see the page titled "DRAFT_PAGE_TITLE" with "Draft" status

    