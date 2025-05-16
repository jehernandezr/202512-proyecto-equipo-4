Feature: Edit a published Post
  As an author
  I want to edit a published post
  So that I can update it for the users

  @user1 @web @requiresRegisterAndLogin
  Scenario Outline: E010 - Como autor edito y republico un published post
    Given I navigate to page as loged admin
    And I create and publish a post with title "<TITLE_NEW_POST>" and body "<BODY_TEXT_POST>"
    And I click on analytics button of the first post
    And I click on actions button
    When I click on edit post option from actions button
    And I edit post title "<edited_title>"
    And I edit post body "<BODY_EDIT_TEXT_POST>"
    And I click on update button
    And I go to posts page
    Then I should see that the post title is "<edited_title>" and status is Published

    Examples:
      | edited_title          |
      | 🐵🙈🙉🙊              |
      | 你好世界                  |
      | السَّلَامُ عَلَيْكُمْ |
      | `⁄€‹›ﬁ7ﬂ8‡°·‚—±         |
      | ¯\\_(ツ)_/¯            |
