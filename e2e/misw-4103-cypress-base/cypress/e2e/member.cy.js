import { setScenarioId, takeStepScreenshot } from "../support/screenshot";
import { AdminRegisterPage } from "./pageObject/AdminRegister";
import { MembersPage } from "./pageObject/Members";

describe("Member", () => {
  /**
   * @type {AdminRegisterPage} adminRegisterPage - The page object for admin registration.
   */
  let adminRegisterPage;
  /**
   * @type {MembersPage} mememberPage - The page object for members.
   */
  let mememberPage;
  let propertiesEnv;
  beforeEach(function () {
    cy.task("initContainer").then((url) => {
      cy.log(`Container started with URL: ${url}`);
      Cypress.env("ghostUrl", url);
      adminRegisterPage = new AdminRegisterPage(url);
      mememberPage = new MembersPage(url);
    });
    cy.fixture("example.json").then((propertiesEnv) => {
      Cypress.env("propertiesEnv", propertiesEnv);
    });
  });

  afterEach(function () {
    cy.task("stopContainer");
  });

  it("E013 - Intentar Crear un nuevo Miembro por primera vez luego de logearse", function () {
    propertiesEnv = Cypress.env("propertiesEnv");
    setScenarioId("e013");

    // Given I navigate to page as loged admin
    // And I wait for 1 seconds
    adminRegisterPage.setupAdminAccount(
      propertiesEnv.ADMIN_NAME,
      propertiesEnv.REGISTER_PAGE_SITE_NAME,
      propertiesEnv.USERNAME,
      propertiesEnv.PASSWORD
    );

    // When I click on the members menu
    // And I wait for 1 seconds
    mememberPage.goToMemberPage();
    takeStepScreenshot("stp1");

    // And I click on the create new member button
    mememberPage.clickCreateNewMemberButton();
    takeStepScreenshot("stp2");

    // And I Write the memer name "<MEMBER_NAME>" and email "<MEMBER_EMAIL>"
    mememberPage.enterMemberName(propertiesEnv.MEMBER_NAME);
    takeStepScreenshot("stp3");
    mememberPage.enterMemberEmail(propertiesEnv.MEMBER_EMAIL);
    takeStepScreenshot("stp4");
    // And I click on the save button
    // And I wait for 1 seconds
    mememberPage.saveMember();
    takeStepScreenshot("stp5");
    // Then I should see the member created date
    mememberPage.assertMemberCreatedAfterSave();
    takeStepScreenshot("stp6");
    // And I should see name "<MEMBER_NAME>" and email "<MEMBER_EMAIL>" in the members list
    mememberPage.goToMemberPage();
    mememberPage.assertMemberOnList(
      propertiesEnv.MEMBER_NAME,
      propertiesEnv.MEMBER_EMAIL
    );
    takeStepScreenshot("stp7");
  });

  it("E014 - Intentar Crear un nuevo Miembro con correo repetido luego de logearse", function () {
    propertiesEnv = Cypress.env("propertiesEnv");
    setScenarioId("e014");

    // Given I navigate to page as loged admin
    // And I wait for 1 seconds
    adminRegisterPage.setupAdminAccount(
      propertiesEnv.ADMIN_NAME,
      propertiesEnv.REGISTER_PAGE_SITE_NAME,
      propertiesEnv.USERNAME,
      propertiesEnv.PASSWORD
    );
    // And I have a member with name "<MEMBER_NAME>" and email "<MEMBER_EMAIL>"
    mememberPage.createFullMember(
      propertiesEnv.MEMBER_NAME,
      propertiesEnv.MEMBER_EMAIL
    );
    takeStepScreenshot("stp1");

    // When I click on the create new member button
    mememberPage.clickCreateNewMemberButton();
    takeStepScreenshot("stp2");
    // And I Write the memer name "<MEMBER_NAME>" and email "<MEMBER_EMAIL>"
    mememberPage.enterMemberName(propertiesEnv.MEMBER_NAME_2);
    mememberPage.enterMemberEmail(propertiesEnv.MEMBER_EMAIL);
    takeStepScreenshot("stp3");
    // And I click on the save button
    mememberPage.saveMember();
    takeStepScreenshot("stp4");
    // And I wait for 1 seconds
    // Then I should see the error message for the email "Member already exists."
    mememberPage.assertMemberRepeated("Member already exists.");
    takeStepScreenshot("stp5");
    // And I should see be able to change the email and create a new member
    mememberPage.enterMemberEmail(propertiesEnv.MEMBER_EMAIL_2);
    mememberPage.saveMember();
    takeStepScreenshot("stp6");
  });

  it("E015 - Editar la informacion de un Miembro luego de tener +1 miembro creado haciendo filtro por el nombre", function () {
    propertiesEnv = Cypress.env("propertiesEnv");
    setScenarioId("e015");

    // Given I navigate to page as loged admin
    // And I wait for 1 seconds
    adminRegisterPage.setupAdminAccount(
      propertiesEnv.ADMIN_NAME,
      propertiesEnv.REGISTER_PAGE_SITE_NAME,
      propertiesEnv.USERNAME,
      propertiesEnv.PASSWORD
    );

    // And I have a member with name "<MEMBER_NAME>" and email "<MEMBER_EMAIL>"
    mememberPage.createFullMember(
      propertiesEnv.MEMBER_NAME,
      propertiesEnv.MEMBER_EMAIL
    );
    takeStepScreenshot("stp1");
    // When I want to edit the member with email "<MEMBER_EMAIL>"
    mememberPage.getMemberFromList(null, propertiesEnv.MEMBER_EMAIL).click();
    takeStepScreenshot("stp2");
    // And I wait for 1 seconds
    // And I change the member name to "<MEMBER_NAME_EDITED>"
    mememberPage.enterMemberName(propertiesEnv.MEMBER_NAME_EDITED);
    takeStepScreenshot("stp3");
    // And I click on the save button
    mememberPage.saveMember();
    takeStepScreenshot("stp4");
    // Then I should see name "<MEMBER_NAME_EDITED>" and email "<MEMBER_EMAIL>" in the members list
    mememberPage.goToMemberPage();
    mememberPage.assertMemberOnList(
      propertiesEnv.MEMBER_NAME_EDITED,
      propertiesEnv.MEMBER_EMAIL
    );
    takeStepScreenshot("stp5");
  });

  it("E016 - Editar la informacion de un Miembro luego de tener +1 miembro creado y eliminarlo finalmente", function () {
    propertiesEnv = Cypress.env("propertiesEnv");
    setScenarioId("e016");

    // Given I navigate to page as loged admin
    // And I wait for 1 seconds
    adminRegisterPage.setupAdminAccount(
      propertiesEnv.ADMIN_NAME,
      propertiesEnv.REGISTER_PAGE_SITE_NAME,
      propertiesEnv.USERNAME,
      propertiesEnv.PASSWORD
    );
    // And I have a member with name "<MEMBER_NAME>" and email "<MEMBER_EMAIL>"
    mememberPage.createFullMember(
      propertiesEnv.MEMBER_NAME,
      propertiesEnv.MEMBER_EMAIL
    );
    takeStepScreenshot("stp1");
    // And I have a member with name "<MEMBER_NAME_2>" and email "<MEMBER_EMAIL_2>"
    mememberPage.createFullMember(
      propertiesEnv.MEMBER_NAME_2,
      propertiesEnv.MEMBER_EMAIL_2
    );
    takeStepScreenshot("stp2");
    // When I want to edit the member with email "<MEMBER_EMAIL>"
    mememberPage.getMemberFromList(null, propertiesEnv.MEMBER_EMAIL).click();
    takeStepScreenshot("stp3");
    // And I wait for 1 seconds
    // And I change the member name to "<MEMBER_NAME_EDITED>"
    mememberPage.enterMemberName(propertiesEnv.MEMBER_NAME_EDITED);
    takeStepScreenshot("stp4");
    // And I click on the save button
    mememberPage.saveMember();
    takeStepScreenshot("stp5");
    // And I wait for 1 seconds

    // And I click on the settings button of the member
    mememberPage.selectMemberActions();
    takeStepScreenshot("stp6");
    // And I delete the member
    mememberPage.deleteMember();
    takeStepScreenshot("stp7");
    // And I wait for 1 seconds
    // Then I should not see the member with name "<MEMBER_NAME_EDITED>" and email "<MEMBER_EMAIL>" in the members list
    mememberPage
      .getMemberFromList(
        propertiesEnv.MEMBER_NAME_EDITED,
        propertiesEnv.MEMBER_EMAIL
      )
      .should("not.exist");
    takeStepScreenshot("stp8");
  });
});
