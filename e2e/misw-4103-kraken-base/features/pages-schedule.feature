Feature: Schedule page
  As an author
  I want to schedule a page in Ghost to publish it in a specific time

  @user1 @web @requiresRegisterAndLogin
    Scenario: E019: Agendar publicación de una pagina y verificar su estado en el listado de paginas como Scheduled
      Given I navigate to page as loged admin
      And I wait for 1 seconds
      And I set the screenshot id to "e019"
      When I go to pages module
      And I wait for 1 seconds
      And I click new page button
      And I wait for 1 seconds
      And I write "SCHEDULED_PAGE_TITLE" in the title field
      And I wait for 1 seconds
      And I click the publish button
      And I wait for 1 seconds      
      And I click the schedule for later option
      And I wait for 1 seconds
      And I click the confirm schedule button
      And I wait for 1 seconds
      And I go back to the pages list
      And I wait for 1 seconds
      Then I should see the page titled "SCHEDULED_PAGE_TITLE" with "Scheduled" status