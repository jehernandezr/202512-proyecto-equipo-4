import { AdminRegisterPage } from "./pageObject/AdminRegister.js";
import { Page } from "./pageObject/Page.js";

// E017: Crear una página en draft y verificar su estado en el listado de páginas como "Draft".
describe("Create a draft page", () => {
  /**
   * @type {Page} tagPage - The page object for tags.
   */
  let pageObject;
  /**
   * @type {AdminRegisterPage} adminRegisterPage - The page object for admin registration.
   */
  let adminRegisterPage;
  let propertiesEnv;

  const initUser = () => {
    propertiesEnv = Cypress.env("propertiesEnv");
    adminRegisterPage.setupAdminAccount(
      propertiesEnv.ADMIN_NAME,
      propertiesEnv.REGISTER_PAGE_SITE_NAME,
      propertiesEnv.USERNAME,
      propertiesEnv.PASSWORD
    );
    cy.wait(1300);
  };
  beforeEach(function () {
    cy.task("initContainer").then((url) => {
      cy.log(`Container started with URL: ${url}`);
      Cypress.env("ghostUrl", url);
      adminRegisterPage = new AdminRegisterPage(url);
      pageObject = new Page(url);
    });
    cy.fixture("example.json").then((propertiesEnv) => {
      Cypress.env("propertiesEnv", propertiesEnv);
    });
  });

  afterEach(function () {
    cy.task("stopContainer");
  });

  it("Debería crear una página en draft", () => {
    const title = "Página draft";
    const status = "Draft";

    initUser();
    pageObject.navigateToUrl("ghost/#/pages");

    pageObject.writePageTitle(title);

    pageObject.navigateToUrl("ghost/#/pages");

    pageObject.validateTitleAndStatus(title, status);
  });

  //E018: Publicar una página y verificar su estado en el listado de páginas como "Published"
  it("Debería publicar una página", () => {
    const title = "Publish page";
    const status = "Published";

    initUser();
    pageObject.navigateToUrl("ghost/#/pages");

    pageObject.writePageTitle(title);

    pageObject.publishFlow();

    pageObject.validateTitleAndStatus(title, status);
  });

  //E019: Agendar publicación de una página y verificar su estado en el listado de páginas como "Scheduled"
  it("Debería agendar la publicación de una página", () => {
    const title = "Schedule page";
    const status = "Scheduled";

    initUser();
    pageObject.navigateToUrl("ghost/#/pages");

    pageObject.writePageTitle(title);

    pageObject.scheduleFlow();

    pageObject.validateTitleAndStatus(title, status);
  });

  //E020: Quitar publicación a una página publicada y moverse al estado "Draft".
  it("Debería quitar una página publicada", () => {
    const title = "Unpublish page";
    const status = "Draft";

    initUser();
    pageObject.navigateToUrl("ghost/#/pages?type=published");

    pageObject.writePageTitle(title);

    pageObject.publishFlow();

    pageObject.unpublishByTitle(title);

    pageObject.navigateToUrl("ghost/#/pages?type=draft");

    pageObject.validateTitleAndStatus(title, status);
  });

  //E021: Desagendar página y moverse al estado "Draft"
  it("Debería quitar una página publicada", () => {
    const title = "Unschedule page";
    const status = "Draft";

    initUser();
    pageObject.navigateToUrl("ghost/#/pages?type=scheduled");

    pageObject.writePageTitle(title);

    pageObject.scheduleFlow();

    pageObject.unscheduleByTitle(title);

    pageObject.navigateToUrl("ghost/#/pages?type=draft");

    pageObject.validateTitleAndStatus(title, status);
  });
});
