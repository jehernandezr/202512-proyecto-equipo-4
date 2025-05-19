import { AdminRegisterPage } from "./pageObject/AdminRegister";

describe("AdminRegister", () => {
  /**
   * @type {AdminRegisterPage} adminRegisterPage - The page object for admin registration.
   */
  let adminRegisterPage;
  let propertiesEnv;
  beforeEach(function () {
    cy.task("initContainer").then((url) => {
      cy.log(`Container started with URL: ${url}`);
      Cypress.env("ghostUrl", url);
      adminRegisterPage = new AdminRegisterPage(url);
    });
    cy.fixture("example.json").then((propertiesEnv) => {
      Cypress.env("propertiesEnv", propertiesEnv);
    });
  });

  afterEach(function () {
    cy.task("stopContainer");
  });

  it("E011.1 - Crear una cuenta admin nueva en el setup datos validos y hacer logout y login nuevamente", function () {
    const { REGISTER_PAGE_SITE_NAME, ADMIN_NAME, USERNAME, PASSWORD } =
      adminRegisterPage.dataPoolApriori("ValidInfo");

    // Given I navigate to page Admin panel and is the first time i open the page
    // And I Wait 1 seconds
    adminRegisterPage.goToAdminPage();

    // When I enter a site name for my site {name}
    adminRegisterPage.enterBlogName(REGISTER_PAGE_SITE_NAME);

    // And I enter my name {name}
    adminRegisterPage.enterFullName(ADMIN_NAME);

    // And I enter email {email}
    adminRegisterPage.enterEmail(USERNAME);

    // And I enter a password {password}
    adminRegisterPage.enterPassword(PASSWORD);

    // And I click on create account
    adminRegisterPage.clickCreateAccount();

    // Then I should see the Welcome message with the site name {name}
    adminRegisterPage
      .obtaintWelcomeMessage()
      .should(
        "contain",
        `Welcome! It’s time to set up ${REGISTER_PAGE_SITE_NAME}.`
      );

    // And I should be able to logout
    adminRegisterPage.logout();

    // And I should be able to login with the same credentials
    adminRegisterPage.sigin(USERNAME, PASSWORD);

    adminRegisterPage.assertIsLoggedIn();
  });

  it("E011.2 - Intentar Crear una cuenta admin nueva en el setup algunos datos vacios", function () {
    const { REGISTER_PAGE_SITE_NAME, ADMIN_NAME, USERNAME, PASSWORD } =
      adminRegisterPage.dataPoolApriori("SomeEmpty");

    // Given I navigate to page Admin panel and is the first time i open the page
    // And I Wait 1 seconds
    adminRegisterPage.goToAdminPage();

    // When I enter a site name for my site {name}
    adminRegisterPage.enterBlogName(REGISTER_PAGE_SITE_NAME);

    // And I enter my name {name}
    adminRegisterPage.enterFullName(ADMIN_NAME);

    // And I enter email {email}
    adminRegisterPage.enterEmail(USERNAME);

    // And I enter a password {password}
    adminRegisterPage.enterPassword(PASSWORD);

    // And I click on create account
    adminRegisterPage.clickCreateAccount();

    // Then I should see the error message "Please fill out every field correctly to set up your site"
    adminRegisterPage.assertInvalidSetupForm();
  });

  it("E011.3 - Intentar Crear una cuenta admin nueva en el setup datos frontera", function () {
    const { REGISTER_PAGE_SITE_NAME, ADMIN_NAME, USERNAME, PASSWORD } =
      adminRegisterPage.dataPoolOnline("Frontier");

    // Given I navigate to page Admin panel and is the first time i open the page
    // And I Wait 1 seconds
    adminRegisterPage.goToAdminPage();

    // When I enter a site name for my site {name}
    adminRegisterPage.enterBlogName(REGISTER_PAGE_SITE_NAME);

    // And I enter my name {name}
    adminRegisterPage.enterFullName(ADMIN_NAME);

    // And I enter email {email}
    adminRegisterPage.enterEmail(USERNAME);

    // And I enter a password {password}
    adminRegisterPage.enterPassword(PASSWORD);

    // And I click on create account
    adminRegisterPage.clickCreateAccount();

    // Then I should see the Welcome message with the site name {name}
    adminRegisterPage
      .obtaintWelcomeMessage()
      .should(
        "contain",
        `Welcome! It’s time to set up ${REGISTER_PAGE_SITE_NAME}.`
      );

    // And I should be able to logout
    adminRegisterPage.logout();

    // And I should be able to login with the same credentials
    adminRegisterPage.sigin(USERNAME, PASSWORD);

    adminRegisterPage.assertIsLoggedIn();
  });

  it("E011.4 - Intentar Crear una cuenta admin nueva en el setup datos invalidos", function () {
    const REGISTER_PAGE_SITE_NAME = adminRegisterPage.pseudoRandomDataType(
      "Invalid",
      "REGISTER_PAGE_SITE_NAME"
    );
    const ADMIN_NAME = adminRegisterPage.pseudoRandomDataType(
      "Invalid",
      "ADMIN_NAME"
    );
    const USERNAME = adminRegisterPage.pseudoRandomDataType(
      "Invalid",
      "USERNAME"
    );
    const PASSWORD = adminRegisterPage.pseudoRandomDataType(
      "Invalid",
      "PASSWORD"
    );

    // Given I navigate to page Admin panel and is the first time i open the page
    // And I Wait 1 seconds
    adminRegisterPage.goToAdminPage();

    // When I enter a site name for my site {name}
    adminRegisterPage.enterBlogName(REGISTER_PAGE_SITE_NAME);

    // And I enter my name {name}
    adminRegisterPage.enterFullName(ADMIN_NAME);

    // And I enter email {email}
    adminRegisterPage.enterEmail(USERNAME);

    // And I enter a password {password}
    adminRegisterPage.enterPassword(PASSWORD);

    // And I click on create account
    adminRegisterPage.clickCreateAccount();

    // Then I should see the error message "Please fill out every field correctly to set up your site"
    adminRegisterPage.assertInvalidSetupForm();
  });

  it("E011.5 - Intentar Crear una cuenta admin nueva en el setup datos correctos pero correo Invalido", function () {
    const { REGISTER_PAGE_SITE_NAME, ADMIN_NAME, PASSWORD } =
      adminRegisterPage.dataPoolApriori("ValidInfo");
    const USERNAME = adminRegisterPage.pseudoRandomDataType(
      "Invalid",
      "USERNAME"
    );

    // Given I navigate to page Admin panel and is the first time i open the page
    // And I Wait 1 seconds
    adminRegisterPage.goToAdminPage();

    // When I enter a site name for my site {name}
    adminRegisterPage.enterBlogName(REGISTER_PAGE_SITE_NAME);

    // And I enter my name {name}
    adminRegisterPage.enterFullName(ADMIN_NAME);

    // And I enter email {email}
    adminRegisterPage.enterEmail(USERNAME);

    // And I enter a password {password}
    adminRegisterPage.enterPassword(PASSWORD);

    // And I click on create account
    adminRegisterPage.clickCreateAccount();

    // Then I should see the error message "Please fill out every field correctly to set up your site"
    adminRegisterPage.assertInvalidSetupForm();
    adminRegisterPage.assertInvalidEmail();
  });

  it("E012.1 - Intento de Login con credenciales vacias", function () {
    const { REGISTER_PAGE_SITE_NAME, ADMIN_NAME, USERNAME, PASSWORD } =
      adminRegisterPage.dataPoolApriori("ValidInfo");
    // Given I am a registered admin
    adminRegisterPage.setupAdminAccount(
      ADMIN_NAME,
      REGISTER_PAGE_SITE_NAME,
      USERNAME,
      PASSWORD
    );
    adminRegisterPage.logout();

    const { USERNAME: EMPTY_USERNAME, PASSWORD: EMPTY_PASSWORD } =
      adminRegisterPage.dataPoolApriori("AllEmpty");
    // When I try to login with Empty credentials
    adminRegisterPage.sigin(EMPTY_USERNAME, EMPTY_PASSWORD);

    // Then i should see the error message "Please fill out the form to sign in"
    adminRegisterPage.assertInvalidLogin("Please fill out the form to sign in");
  });
  it("E012.2 - Intento de Login con credenciales invalidas en formato incorrecto", function () {
    const { REGISTER_PAGE_SITE_NAME, ADMIN_NAME, USERNAME, PASSWORD } =
      adminRegisterPage.dataPoolApriori("ValidInfo");
    const INVALID_USERNAME = adminRegisterPage.pseudoRandomDataType(
      "Invalid",
      "USERNAME"
    );
    const INVALID_PASSWORD = adminRegisterPage.pseudoRandomDataType(
      "Invalid",
      "PASSWORD"
    );

    // Given I am a registered admin
    adminRegisterPage.setupAdminAccount(
      ADMIN_NAME,
      REGISTER_PAGE_SITE_NAME,
      USERNAME,
      PASSWORD
    );
    adminRegisterPage.logout();

    // When I try to login with invalid credentials
    adminRegisterPage.sigin(INVALID_USERNAME, INVALID_PASSWORD);

    // And see the error message "Please fill out the form to sign in"
    adminRegisterPage.assertInvalidLogin(
      "Please fill out the form to sign in"
    );

    // And I corrrect and enter the valid credentials "<USERNAME>" and "<PASSWORD>"
    adminRegisterPage.cleanSignIn();
    adminRegisterPage.sigin(USERNAME, PASSWORD);

    // Then I should be logged in successfully
    adminRegisterPage.assertIsLoggedIn();
  });
  it("E012.3 - Intento de Login con correo invalido contraseña correcta", function () {
    const { REGISTER_PAGE_SITE_NAME, ADMIN_NAME, USERNAME, PASSWORD } =
      adminRegisterPage.dataPoolApriori("ValidInfo");

    const INVALID_USERNAME = adminRegisterPage.pseudoRandomDataType(
      "NotExisting",
      "USERNAME"
    );
    // Given I am a registered admin
    adminRegisterPage.setupAdminAccount(
      ADMIN_NAME,
      REGISTER_PAGE_SITE_NAME,
      USERNAME,
      PASSWORD
    );
    adminRegisterPage.logout();

    // When I try to login with invalid email and valid password
    adminRegisterPage.sigin(INVALID_USERNAME, PASSWORD);

    // Then i should see the error message "There is no user with that email address"
    adminRegisterPage.assertInvalidLogin(
      "There is no user with that email address"
    );
  });
  it("E012.4 - Intento de Login con correo valido y contraseña incorrecta", function () {
    const { REGISTER_PAGE_SITE_NAME, ADMIN_NAME, USERNAME, PASSWORD } =
      adminRegisterPage.dataPoolApriori("ValidInfo");

    const INVALID_PASSWORD = adminRegisterPage.pseudoRandomDataType(
      "NotExisting",
      "PASSWORD"
    );
    // Given I am a registered admin
    adminRegisterPage.setupAdminAccount(
      ADMIN_NAME,
      REGISTER_PAGE_SITE_NAME,
      USERNAME,
      PASSWORD
    );
    adminRegisterPage.logout();

    // When I try to login with invalid credentials
    adminRegisterPage.sigin(USERNAME, INVALID_PASSWORD);

    // Then i should see the error message "Your password is incorrect"
    adminRegisterPage.assertInvalidLogin("Your password is incorrect");
  });
  it("E012.5 - Intento de Login con credenciales incorrectas y retrie de login correcto", function () {
    const { REGISTER_PAGE_SITE_NAME, ADMIN_NAME, USERNAME, PASSWORD } =
      adminRegisterPage.dataPoolApriori("ValidInfo");
    const INVALID_USERNAME = adminRegisterPage.pseudoRandomDataType(
      "NotExisting",
      "USERNAME"
    );
    const INVALID_PASSWORD = adminRegisterPage.pseudoRandomDataType(
      "NotExisting",
      "PASSWORD"
    );

    // Given I am a registered admin
    adminRegisterPage.setupAdminAccount(
      ADMIN_NAME,
      REGISTER_PAGE_SITE_NAME,
      USERNAME,
      PASSWORD
    );
    adminRegisterPage.logout();

    // When I try to login with invalid credentials
    adminRegisterPage.sigin(INVALID_USERNAME, INVALID_PASSWORD);

    // And see the error message "There is no user with that email address."
    adminRegisterPage.assertInvalidLogin(
      "There is no user with that email address."
    );

    // And I corrrect and enter the valid credentials "<USERNAME>" and "<PASSWORD>"
    adminRegisterPage.cleanSignIn();
    adminRegisterPage.sigin(USERNAME, PASSWORD);

    // Then I should be logged in successfully
    adminRegisterPage.assertIsLoggedIn();
  });
  it("E012.6 - Intento de Login con credenciales incorrectas y muchos retries bloquear usuario", function () {
    const { REGISTER_PAGE_SITE_NAME, ADMIN_NAME, USERNAME, PASSWORD } =
      adminRegisterPage.dataPoolApriori("ValidInfo");
    // Given I am a registered admin
    adminRegisterPage.setupAdminAccount(
      ADMIN_NAME,
      REGISTER_PAGE_SITE_NAME,
      USERNAME,
      PASSWORD
    );
    adminRegisterPage.logout();

    const INVALID_PASSWORD = adminRegisterPage.pseudoRandomDataType(
      "NotExisting",
      "PASSWORD"
    );

    // When I try to login with invalid credentials too many times
    for (let i = 0; i < 5; i++) {
      adminRegisterPage.sigin(USERNAME, INVALID_PASSWORD);
      adminRegisterPage.assertInvalidLogin("Your password is incorrect");
      adminRegisterPage.cleanSignIn();
    }
    adminRegisterPage.sigin(USERNAME, INVALID_PASSWORD);

    // Then I should see the error message "Too many login attempts"
    adminRegisterPage.assertInvalidLogin("Too many login attempts");
  });
});
