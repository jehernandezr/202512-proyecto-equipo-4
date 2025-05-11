Feature: Delete a published Post
  As an author
  I want to delete a published post
  So that I can remove it from my site

  @user1 @web @requiresRegisterAndLogin
  Scenario: E007 - Como autor elimino un published post
    Given I navigate to page as loged admin
    And I set the screenshot id to "e007"
    And I create and publish a post with title "<TITLE_DELETE_PUBLISHED_POST>" and body "<BODY_TEXT_POST>"
    When I click on the published post with title "<TITLE_DELETE_PUBLISHED_POST>"
    And I open the post settings sidebar
    And I click on delete post button
    And I click on delete post to confirm
    Then I should not see the published post with title "<TITLE_DELETE_PUBLISHED_POST>"
