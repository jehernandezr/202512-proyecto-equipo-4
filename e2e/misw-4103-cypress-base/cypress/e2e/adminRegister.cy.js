import { setScenarioId, takeStepScreenshot } from "../support/screenshot";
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

  it("E011 - Crear una cuenta admin nueva en el setup y hacer logout y login nuevamente", function () {
    propertiesEnv = Cypress.env("propertiesEnv");
    setScenarioId("e011");
    // Given I navigate to page Admin panel and is the first time i open the page
    // And I Wait 1 seconds
    adminRegisterPage.goToAdminPage();
    takeStepScreenshot("stp1");

    // When I enter a site name for my site {name}
    adminRegisterPage.enterBlogName(propertiesEnv.REGISTER_PAGE_SITE_NAME);
    takeStepScreenshot("stp2");
    // And I enter my name {name}
    adminRegisterPage.enterFullName(propertiesEnv.ADMIN_NAME);
    takeStepScreenshot("stp3");
    // And I enter email {email}
    adminRegisterPage.enterEmail(propertiesEnv.USERNAME);
    takeStepScreenshot("stp4");
    // And I enter a password {password}
    adminRegisterPage.enterPassword(propertiesEnv.PASSWORD);
    takeStepScreenshot("stp5");

    // And I click on create account
    adminRegisterPage.clickCreateAccount();
    takeStepScreenshot("stp6");

    // Then I should see the Welcome message with the site name {name}
    adminRegisterPage
      .obtaintWelcomeMessage()
      .should(
        "contain",
        `Welcome! It’s time to set up ${propertiesEnv.REGISTER_PAGE_SITE_NAME}.`
      );
    takeStepScreenshot("stp7");
    // And I should be able to logout
    adminRegisterPage.logout();
    takeStepScreenshot("stp8");
    // And I should be able to login with the same credentials
    adminRegisterPage.sigin(propertiesEnv.USERNAME, propertiesEnv.PASSWORD);
    takeStepScreenshot("stp9");
    adminRegisterPage.assertIsLoggedIn();
  });

  it("E012 - Intento de Login con credenciales incorrectas y correcion de credenciales para un login exitoso", function () {
    setScenarioId("e012");
    propertiesEnv = Cypress.env("propertiesEnv");
    // Given I am a registered admin
    adminRegisterPage.setupAdminAccount(
      propertiesEnv.ADMIN_NAME,
      propertiesEnv.REGISTER_PAGE_SITE_NAME,
      propertiesEnv.USERNAME,
      propertiesEnv.PASSWORD
    );
    adminRegisterPage.logout();
    takeStepScreenshot("stp1");
    // When I try to login with invalid credentials
    adminRegisterPage.sigin("invalidUser@yopmail.com", propertiesEnv.PASSWORD);
    takeStepScreenshot("stp2");
    // And see the error message "There is no user with that email address."
    adminRegisterPage.assertInvalidLogin(
      "There is no user with that email address."
    );
    takeStepScreenshot("stp3");
    // And I corrrect and enter the valid credentials "<USERNAME>" and "<PASSWORD>"
    adminRegisterPage.cleanSignIn();
    adminRegisterPage.sigin(propertiesEnv.USERNAME, propertiesEnv.PASSWORD);
    takeStepScreenshot("stp4");
    // Then I should be logged in successfully
    adminRegisterPage.assertIsLoggedIn();
    takeStepScreenshot("stp5");
  });
});
