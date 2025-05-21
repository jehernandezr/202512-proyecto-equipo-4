import { AdminRegisterPage } from "./pageObject/AdminRegister.js";
import {setScenarioId, takeStepScreenshot} from "../support/screenshot";
import { Page } from "./pageObject/Page.js";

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

  // E017: Crear una página en draft y verificar su estado en el listado de páginas como "Draft".
  it("Debería crear una página en draft", () => {

    setScenarioId('e017');    
    const title = "Página draft";
    const status = "Draft";

    initUser();
    pageObject.navigateToUrl("ghost/#/pages");
    takeStepScreenshot('stp1');
    
    pageObject.createNewPage();
    takeStepScreenshot('stp2');
    
    pageObject.writePageTitle(title);  
    takeStepScreenshot('stp3');
    
    pageObject.navigateToUrl("ghost/#/pages");
    pageObject.validateTitleAndStatus(title, status);
    takeStepScreenshot('stp4');
  });

  //E018: Publicar una página y verificar su estado en el listado de páginas como "Published"
  it("Debería publicar una página", () => {
    setScenarioId('e018');
    const title = "Publish page";
    const status = "Published";

    initUser();
    pageObject.navigateToUrl("ghost/#/pages");
    takeStepScreenshot('stp1');

    pageObject.createNewPage();
    takeStepScreenshot('stp2');

    pageObject.writePageTitle(title);
    takeStepScreenshot('stp3');
    
    pageObject.publish();
    takeStepScreenshot('stp4');

    pageObject.confirmPublish();
    takeStepScreenshot('stp5');

    pageObject.closePublishFlow();

    pageObject.validateTitleAndStatus(title, status);
    takeStepScreenshot('stp6');
  });

  //E019: Agendar publicación de una página y verificar su estado en el listado de páginas como "Scheduled"
  it("Debería agendar la publicación de una página", () => {
    setScenarioId('e019');
    const title = "Schedule page";
    const status = "Scheduled";

    initUser();
    pageObject.navigateToUrl("ghost/#/pages");
    takeStepScreenshot('stp1');

    pageObject.createNewPage();
    takeStepScreenshot('stp2');

    pageObject.writePageTitle(title);
    takeStepScreenshot('stp3');

    pageObject.schedule();
    takeStepScreenshot('stp4');

    pageObject.confirmSchedule();
    takeStepScreenshot('stp5');

    pageObject.closeScheduleFlow();

    pageObject.validateTitleAndStatus(title, status);
    takeStepScreenshot('stp6');
  });

  //E020: Quitar publicación a una página publicada y moverse al estado "Draft".
  it("Debería quitar una página publicada", () => {
    setScenarioId('e020');
    const title = "Unpublish page";
    const status = "Draft";

    initUser();
    pageObject.navigateToUrl("ghost/#/pages");
    takeStepScreenshot('stp1');

    pageObject.createNewPage();
    takeStepScreenshot('stp2');

    pageObject.writePageTitle(title);
    takeStepScreenshot('stp3');

    pageObject.publish();
    takeStepScreenshot('stp4');

    pageObject.confirmPublish();
    takeStepScreenshot('stp5');

    pageObject.closePublishFlow();
    pageObject.unpublishByTitle(title);
    takeStepScreenshot('stp6');

    pageObject.navigateToUrl("ghost/#/pages");    
    pageObject.validateTitleAndStatus(title, status);
    takeStepScreenshot('stp7');
  });

  //E021: Desagendar página y moverse al estado "Draft"
  it("Debería quitar una página publicada", () => {
    setScenarioId('e021');
    const title = "Unschedule page";
    const status = "Draft";

    initUser();
    pageObject.navigateToUrl("ghost/#/pages");
    takeStepScreenshot('stp1');

    pageObject.createNewPage();
    takeStepScreenshot('stp2');

    pageObject.writePageTitle(title);
    takeStepScreenshot('stp3');

    pageObject.schedule();
    takeStepScreenshot('stp4');

    pageObject.confirmSchedule();
    takeStepScreenshot('stp5');

    pageObject.closeScheduleFlow();
    pageObject.unscheduleByTitle(title);
    takeStepScreenshot('stp6');

    pageObject.navigateToUrl("ghost/#/pages");    
    pageObject.validateTitleAndStatus(title, status);
    takeStepScreenshot('stp7');
  });
});
