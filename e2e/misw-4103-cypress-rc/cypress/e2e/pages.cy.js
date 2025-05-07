import {Page} from './pageObject/Page.js';

const pageObject = new Page();

// E017: Crear una página en draft y verificar su estado en el listado de páginas como "Draft".
describe("Create a draft page", () => {
  beforeEach(() => {
    cy.visit("http://localhost:2368/ghost/#/signin");
    cy.get("#identification").type("equipo-4@email.com");
    cy.get("#password").type("Uniandes123.");
    cy.get("button.login").click();
    cy.wait(1000);
  });

  it("Debería crear una página en draft", () => {
    const title = "Página draft";
    const status = "Draft";

    pageObject.navigateToUrl("http://localhost:2368/ghost/#/pages");

    pageObject.writePageTitle(title);

    pageObject.navigateToUrl("http://localhost:2368/ghost/#/pages");

    pageObject.validateTitleAndStatus(title, status);
  });

  
  //E018: Publicar una página y verificar su estado en el listado de páginas como "Published"
  it("Debería publicar una página", () => {
    const title = "Publish page";
    const status = "Published";

    pageObject.navigateToUrl("http://localhost:2368/ghost/#/pages");

    pageObject.writePageTitle(title);

    pageObject.publishFlow();

    pageObject.validateTitleAndStatus(title, status);
  });


  //E019: Agendar publicación de una página y verificar su estado en el listado de páginas como "Scheduled"
  it("Debería agendar la publicación de una página", () => {
    const title = "Schedule page";
    const status = "Scheduled";

    pageObject.navigateToUrl("http://localhost:2368/ghost/#/pages");

    pageObject.writePageTitle(title);

    pageObject.scheduleFlow();

    pageObject.validateTitleAndStatus(title, status);
  });


  //E020: Quitar publicación a una página publicada y moverse al estado "Draft".
  it("Debería quitar una página publicada", () => {
    const title = "Unpublish page";
    const status = "Draft";

    pageObject.navigateToUrl(
      "http://localhost:2368/ghost/#/pages?type=published"
    );

    pageObject.writePageTitle(title);

    pageObject.publishFlow();

    pageObject.unpublishByTitle(title);

    pageObject.navigateToUrl("http://localhost:2368/ghost/#/pages?type=draft");

    pageObject.validateTitleAndStatus(title, status);
  });


  //E021: Desagendar página y moverse al estado "Draft"
  it("Debería quitar una página publicada", () => {
    const title = "Unschedule page";
    const status = "Draft";

    pageObject.navigateToUrl(
      "http://localhost:2368/ghost/#/pages?type=scheduled"
    );

    pageObject.writePageTitle(title);

    pageObject.scheduleFlow();

    pageObject.unscheduleByTitle(title);

    pageObject.navigateToUrl("http://localhost:2368/ghost/#/pages?type=draft");

    pageObject.validateTitleAndStatus(title, status);
  });
});
