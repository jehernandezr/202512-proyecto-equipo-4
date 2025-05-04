Feature: Login

  @user1 @web
  Scenario: E012 - Intento de Login con credenciales incorrectas y correcion de credenciales para un login exitoso
    Given I am a registered admin
    When I try to login with invalid credentials
    Then I should see the error message "There is no user with that email address."
    When I corrrect and enter the valid credentials "<USERNAME>" and "<PASSWORD>"
    Then I should be logged in successfully
