Feature: Create and Publish a new Post
  As an author
  I want to try to create a post with a title smaller than 255 chars and publish it
  So that it appears publicly on my site

  @user1 @web @requiresRegisterAndLogin
  Scenario Outline: E006.3 - Prueba de borde con títulos de post cercanos al límite de 255-1 y 255 caracteres
    Given I navigate to page as loged admin
    When I click on new post button
    And I enter post title "<title>"
    And I enter post body "<BODY_TEXT_POST>"
    And I click on publish button
    And I click on continue to review
    And I confirm publish post
    And I close publish panel
    Then I should see that the post title is "<title>" and status is Published
    And I wait for 1 seconds

    Examples:
      | title       |
      | 254AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA |
      | 255AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA |
