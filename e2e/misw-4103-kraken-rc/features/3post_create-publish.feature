Feature: Create and Publish a new Post
  As an author
  I want to create a post with a title until 255 chars and publish it
  So that it appears publicly on my site

  @user1 @web @requiresRegisterAndLogin
  Scenario Outline: E0066.2 - Prueba de borde con títulos de post cercanos al límite de 255+1 caracteres
    Given I navigate to page as loged admin
    When I click on new post button
    And I enter post title "<title>"
    And I enter post body "<BODY_TEXT_POST>"
    Then I should not see the publish button
    And I wait

    Examples:
      | title       |
      | 256AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA |
