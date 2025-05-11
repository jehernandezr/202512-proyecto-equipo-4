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

    // And I click on setup my account
    adminRegisterPage.clickSetupMyAccount();
    takeStepScreenshot("stp2");

    // When I enter a site name for my site {name}
    adminRegisterPage.enterBlogName(propertiesEnv.REGISTER_PAGE_SITE_NAME);
    takeStepScreenshot("stp3");
    // And I enter my name {name}
    adminRegisterPage.enterFullName(propertiesEnv.ADMIN_NAME);
    takeStepScreenshot("stp4");
    // And I enter email {email}
    adminRegisterPage.enterEmail(propertiesEnv.USERNAME);
    takeStepScreenshot("stp5");
    // And I enter a password {password}
    adminRegisterPage.enterPassword(propertiesEnv.PASSWORD);
    takeStepScreenshot("stp6");

    // And I click on create account
    adminRegisterPage.clickCreateAccount();
    takeStepScreenshot("stp7");

    // And I skip the invite
    adminRegisterPage.skipInvite();
    takeStepScreenshot("stp8");

    // Then I should see the Welcome message with the site name {name}
    adminRegisterPage
      .obtaintWelcomeMessage()
      .should(
        "contain",
        `Dashboard`
      );
    takeStepScreenshot("stp9");
    // And I should be able to logout
    adminRegisterPage.logout();
    takeStepScreenshot("stp10");
    // And I should be able to login with the same credentials
    adminRegisterPage.sigin(propertiesEnv.USERNAME, propertiesEnv.PASSWORD);
    takeStepScreenshot("stp11");
    adminRegisterPage.assertIsLoggedIn();
  });

});
