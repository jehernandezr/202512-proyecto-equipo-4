Feature: Register Admin


@user1 @web
Scenario: E011 - Crear una cuenta admin nueva en el setup y hacer logout y login nuevamente
  Given I navigate to page Admin panel and is the first time i open the page
  And I set the screenshot id to "e011"
  And I click on setup my account
  And I wait for 1 seconds
  When I enter a site name for my site "<REGISTER_PAGE_SITE_NAME>"
  And I enter my name "<ADMIN_NAME>"
  And I enter email "<USERNAME>"
  And I enter a password "<PASSWORD>"
  And I click on create account
  And I skip the invite
  Then I should see the Welcome message with the site name "<REGISTER_PAGE_SITE_NAME>"
  And I should be able to logout
  And I should be able to login same credentials "<USERNAME>" "<PASSWORD>"



  