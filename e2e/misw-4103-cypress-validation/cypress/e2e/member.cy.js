import { faker } from "@faker-js/faker";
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

  const initUser = () => {
    propertiesEnv = Cypress.env("propertiesEnv");
    adminRegisterPage.setupAdminAccount(
      propertiesEnv.ADMIN_NAME,
      propertiesEnv.REGISTER_PAGE_SITE_NAME,
      propertiesEnv.USERNAME,
      propertiesEnv.PASSWORD
    );
  };

  afterEach(function () {
    cy.task("stopContainer");
  });

  const validMemberStepsSuite = (MEMBER_NAME, MEMBER_EMAIL) => {
    // When I click on the members menu
    // And I wait for 1 seconds
    mememberPage.goToMemberPage();

    // And I click on the create new member button
    mememberPage.clickCreateNewMemberButton();

    // And I Write the memer name "<MEMBER_NAME>" and email "<MEMBER_EMAIL>"
    mememberPage.enterMemberName(MEMBER_NAME);

    mememberPage.enterMemberEmail(MEMBER_EMAIL);

    // And I click on the save button
    // And I wait for 1 seconds
    mememberPage.saveMember();

    // Then I should see the member created date
    mememberPage.assertMemberCreatedAfterSave();

    // And I should see name "<MEMBER_NAME>" and email "<MEMBER_EMAIL>" in the members list
    mememberPage.goToMemberPage();
    mememberPage.assertMemberOnList(MEMBER_NAME, MEMBER_EMAIL);
  };

  const invalidOhterFiledsStepsSuite = (
    MEMBER_NAME,
    MEMBER_EMAIL,
    MEMBER_LABEL,
    MEMEBER_NOTE,
    type
  ) => {
    // When I click on the members menu
    // And I wait for 1 seconds
    mememberPage.goToMemberPage();

    mememberPage.ignoreCurrentSaveOrEdit();

    // And I click on the create new member button
    mememberPage.clickCreateNewMemberButton();

    // And I Write the memer name "<MEMBER_NAME>" and email "<MEMBER_EMAIL>"
    mememberPage.enterMemberName(MEMBER_NAME);

    mememberPage.enterMemberEmail(MEMBER_EMAIL);

    mememberPage.enterMemberLabel(MEMBER_LABEL);
    mememberPage.enterMemberNote(MEMEBER_NOTE);

    // And I click on the save button
    // And I wait for 1 seconds
    mememberPage.saveMember();

    // Then I should see error
    if (type === "InvalidEmail")
      mememberPage.assertInvalidEmail(
        /Invalid Email|Email cannot be longer than 191/
      );
    else if (type === "InvalidNote")
      mememberPage.assertInvalidNote("Note is too long");
    else
      mememberPage.assertInvalidMemeberName(
        "Name cannot be longer than 191 characters"
      );
  };

  const invalidLabelStepsSuite = (MEMBER_NAME, MEMBER_EMAIL, MEMBER_LABEL) => {
    // When I click on the members menu
    // And I wait for 1 seconds
    mememberPage.goToMemberPage();

    mememberPage.ignoreCurrentSaveOrEdit();

    // And I click on the create new member button
    mememberPage.clickCreateNewMemberButton();

    // And I Write the memer name "<MEMBER_NAME>" and email "<MEMBER_EMAIL>"
    mememberPage.enterMemberName(MEMBER_NAME);

    mememberPage.enterMemberEmail(MEMBER_EMAIL);

    mememberPage.enterMemberLabel(MEMBER_LABEL);

    // And I click on the save button
    // And I wait for 1 seconds
    mememberPage.saveMember();

    // Then I should see the member created date
    mememberPage.assertInvalidLabel("Validation failed for name");
  };

  it(`E013.1 - Intentar Crear un nuevo Miembro Datos Validos`, function () {
    const cases = mememberPage.dataPollApriori("Valid");
    // Given I navigate to page as loged admin
    // And I wait for 1 seconds
    initUser();

    cases.forEach(({ name, email }) => {
      validMemberStepsSuite(name, email);
    });
  });

  it("E013.2 - Intentar Crear un nuevo Miembro con tag no valido", function () {
    const cases = mememberPage.dataPoolOnline("InvalidLabel");
    // Given I navigate to page as loged admin
    // And I wait for 1 seconds
    initUser();

    cases.forEach(({ name, email, label }) => {
      invalidLabelStepsSuite(name, email, label);
    });
  });

  it("E013.3 - Intentar Crear un nuevo Miembro con email o nombre o note no valido", function () {
    const cases = mememberPage.dataPoolOnline("InvalidNameOrEmailOrTitle");

    // Given I navigate to page as loged admin
    // And I wait for 1 seconds
    initUser();
    cases.forEach(({ name, email, label, note, type }) => {
      invalidOhterFiledsStepsSuite(name, email, label, note, type);
    });
  });

  it("E014 - Intentar Crear un nuevo Miembro con correo repetido luego de logearse", function () {
    const cases = mememberPage.dataPollApriori("Valid");
    // Given I navigate to page as loged admin
    // And I wait for 1 seconds
    initUser();

    cases.forEach(({ name, email }) => {
      // And I have a member with name "<MEMBER_NAME>" and email "<MEMBER_EMAIL>"
      validMemberStepsSuite(name, email);
    });

    cases.forEach(({ name, email }) => {
      // When I click on the create new member button
      mememberPage.clickCreateNewMemberButton();

      // And I Write the memer name "<MEMBER_NAME>" and email "<MEMBER_EMAIL>"
      mememberPage.enterMemberName(name);
      mememberPage.enterMemberEmail(email);

      // And I click on the save button
      mememberPage.saveMember();

      // And I wait for 1 seconds
      // Then I should see the error message for the email "Member already exists."
      mememberPage.assertMemberRepeated("Member already exists.");
      // And I should see be able to change the email and create a new member
      mememberPage.enterMemberEmail(faker.internet.email());
      mememberPage.saveMember();
      mememberPage.assertMemberCreatedAfterSave();
      mememberPage.goToMemberPage();
    });
  });

  it("E015 - Editar la informacion de un Miembro luego de tener +1 miembro creado haciendo filtro por el nombre", function () {
    propertiesEnv = Cypress.env("propertiesEnv");

    // Given I navigate to page as loged admin
    // And I wait for 1 seconds
    initUser();

    // And I have a member with name "<MEMBER_NAME>" and email "<MEMBER_EMAIL>"
    mememberPage.createFullMember(
      propertiesEnv.MEMBER_NAME,
      propertiesEnv.MEMBER_EMAIL
    );

    // When I want to edit the member with email "<MEMBER_EMAIL>"
    mememberPage.getMemberFromList(null, propertiesEnv.MEMBER_EMAIL).click();

    // And I wait for 1 seconds
    // And I change the member name to "<MEMBER_NAME_EDITED>"
    mememberPage.enterMemberName(propertiesEnv.MEMBER_NAME_EDITED);

    // And I click on the save button
    mememberPage.saveMember();

    // Then I should see name "<MEMBER_NAME_EDITED>" and email "<MEMBER_EMAIL>" in the members list
    mememberPage.goToMemberPage();
    mememberPage.assertMemberOnList(
      propertiesEnv.MEMBER_NAME_EDITED,
      propertiesEnv.MEMBER_EMAIL
    );
  });

  it("E016 - Editar la informacion de un Miembro luego de tener +1 miembro creado y eliminarlo finalmente", function () {
    let cases = mememberPage.dataPollApriori("Valid");
    // Given I navigate to page as loged admin
    // And I wait for 1 seconds
    initUser();

    cases.forEach(({ name, email }) => {
      // And I have a member with name "<MEMBER_NAME>" and email "<MEMBER_EMAIL>"
      validMemberStepsSuite(name, email);
    });
    mememberPage.createFullMember(faker.person.fullName(), faker.internet.email());

    for (const caseEl of cases) {
      const { email } = caseEl;
      const updatedName = faker.person.fullName();

      // When I want to edit the member with email "<MEMBER_EMAIL>"
      mememberPage.getMemberFromList(null, email).click();

      // And I wait for 1 seconds
      // And I change the member name to "<MEMBER_NAME_EDITED>"
      mememberPage.enterMemberName(updatedName);

      // And I click on the save button
      mememberPage.saveMember();

      // And I wait for 1 seconds

      // And I click on the settings button of the member
      mememberPage.selectMemberActions();

      // And I delete the member
      mememberPage.deleteMember();

      // And I wait for 1 seconds
      // Then I should not see the member with name "<MEMBER_NAME_EDITED>" and email "<MEMBER_EMAIL>" in the members list
      mememberPage.getMemberFromList(updatedName, email).should("not.exist");

      cases = cases.filter((caseEl) => caseEl.email !== email);
    }
  });
});
