Feature: Tag Public New

  @user1 @web @requiresRegisterAndLogin
  Scenario Outline: E001.4 - Crear tag con Naughty String en nombre
    Given I navigate to page as loged admin
    When I click on the tags menu
    And I click on the new tag button
    And I enter tag name "<name>"
    And I enter tag color "ff6600"
    And I enter tag slug "<slug>"
    And I enter tag description "<description>"
    And I click save tag button
    Then I should see the tag "<name>" in the tag list

    Examples:
      | name                                         | slug               | description                       |
      | <img src=x onerror=alert('hi') />           | tag-naughty-1      | Tag con nombre con HTML injection |
      | Z̮̞̠͙͔ͅḀ̗̞͈̻̗Ḷ͙͎̯̹̞͓G̻O̭̗̮               | tag-naughty-2      | Tag con texto zalgo               |
      | 👩🏽                                         | tag-naughty-3      | Tag con emoji                     |
      | 1E+02                                       | tag-naughty-4      | Tag con notación exponencial      |
      | () { 0; }; touch /tmp/blns.shellshock1.fail; | tag-naughty-5      | Tag con string tipo shellshock    |
