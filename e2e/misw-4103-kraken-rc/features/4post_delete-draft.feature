Feature: Delete a draft Post
  As an author
  I want to delete a draft post
  So that I can remove it from my site

  @user1 @web @requiresRegisterAndLogin
  Scenario: E009 - Como autor elimino un draft post
    Given I navigate to page as loged admin
    And I set the screenshot id to "e009"
    And I create a draft post with title "<TITLE_DELETE_DRAFT_POST>" and body "<BODY_TEXT_POST>"
    When I right click on the draft post with title "<TITLE_DELETE_DRAFT_POST>"
    And I click on delete option button
    And I click on delete to confirm
    Then I should not see the draft post with title "<TITLE_DELETE_DRAFT_POST>"
