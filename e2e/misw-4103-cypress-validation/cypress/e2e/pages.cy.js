import { AdminRegisterPage } from "./pageObject/AdminRegister.js";
import { setScenarioId, takeStepScreenshot } from "../support/screenshot";
import { Page } from "./pageObject/Page.js";
import { faker } from "@faker-js/faker";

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
  
  // E017.1: Crear una página en draft con título menor o igual 255 caracteres".
  it("E017.1: Crear una página en draft con título válido", () => {
    setScenarioId("e017.1");
    const title = faker.string.alpha({ length: 255 });
    const status = "Draft";
    initUser();
    pageObject.navigateToUrl("ghost/#/pages");
    pageObject.createNewPage();
    pageObject.writePageTitle(title);
    pageObject.navigateToUrl("ghost/#/pages");
    pageObject.validateTitleAndStatus(title, status);
  });
  
  // E017.2: Publicar una página con título mayor a 255 caracteres.
  it("E017.2: Publicar una página con título mayor a 255", () => {
    setScenarioId("e017.2");
    const title = faker.string.alpha({ length: 255 });
    initUser();
    //GIVEN
    pageObject.navigateToUrl("ghost/#/pages");
    //WHEN
    pageObject.createNewPage();
    //AND
    pageObject.writePageTitle(title);
    //AND
    pageObject.writePageTitle(`${title}a`); //Caracter extra
    //AND
    pageObject.publish();
    //THEN
    pageObject.getTitleAlertError();
  });

  

  // E017.3: Publicar una página con título cadena vacía".
  it("E017.3: Publicar una página con título cadena vacía", () => {
    setScenarioId("e017.3");
    const title = "something";
    initUser();
    //GIVEN
    pageObject.navigateToUrl("ghost/#/pages");
    //WHEN
    pageObject.createNewPage();
    //AND
    pageObject.writePageTitle(title);
    //AND
    pageObject.clearPageTitle();
    //AND
    pageObject.publish();
    pageObject.publishContinue();
    pageObject.confirmPublish();
    pageObject.closePublishFlow();
    //THEN
    pageObject.validateTitleAndStatus("(Untitled)", "Published");
  });

  // E017.4: Editar título de una página publicada.
  it("E017.4: Editar título de una página publicada", () => {
    setScenarioId("e017.4");
    const title = faker.lorem.sentence(3);
    const updatedTitle = faker.lorem.sentence(3);
    const status = "Published";
    initUser();
    //GIVEN
    pageObject.navigateToUrl("ghost/#/pages");
    //WHEN
    pageObject.createNewPage();
    //AND
    pageObject.writePageTitle(title);
    //AND
    pageObject.publish();
    pageObject.publishContinue();
    pageObject.confirmPublish();
    pageObject.closePublishFlow();
    //AND
    pageObject.navigateToUrl("ghost/#/pages");
    //AND
    pageObject.clickPublishedPage(title, status);
    //AND
    pageObject.writePageTitle(updatedTitle);
    //AND
    pageObject.updatePage();
    //AND
    pageObject.navigateToUrl("ghost/#/pages");

    //then
    pageObject.validateTitleAndStatus(updatedTitle, status);
  });

  //E018.1: Publicar una página en con imagen válida".
  it("E018.1: Publicar una página con imagen válida", () => {
    setScenarioId("e018.1");
    const title = "Page with image";
    const pageUrl = "page-with-image";
    const imageUrl = faker.image.avatar({ width: 600, height: 400 });
    const localPath = "cypress/fixtures/faker-image.jpg";
    const imageName = "faker-image.jpg";
    cy.task("downloadImage", { url: imageUrl, path: localPath });
    initUser();
    //GIVEN
    pageObject.navigateToUrl("ghost/#/pages");
    //WHEN
    pageObject.createNewPage();
    //AND
    pageObject.writePageTitle(title);
    //AND
    pageObject.openFileDialog(imageName);
    //AND
    pageObject.publish();
    pageObject.publishContinue();
    pageObject.confirmPublish();
    //AND
    pageObject.navigateToUrl(`${pageUrl}`);
    //THEN
    pageObject.findImage(imageName);
  });

  //E018.2: Intentar cargar un archivo de formato texto en input de imagen".
  it("E018.2: Intentar cargar un archivo de formato texto en input de imagen", () => {
    //   setScenarioId('e018.1');
    const title = "Page without image";
    const fileName = "fake-file.txt";

    cy.task("createTextFile");
    initUser();
    //GIVEN
    pageObject.navigateToUrl("ghost/#/pages");
    //WHEN
    pageObject.createNewPage();
    //AND
    pageObject.writePageTitle(title);
    //AND
    pageObject.openFileDialog(fileName);
    //THEN
    pageObject.findUploadimageError();
  });

  //E019.1: Publicar una página con cuerpo de caracteres normales".
  it("E019.1: Publicar una página con cuerpo de caracteres normales", () => {
    setScenarioId("e019.1");
    const title = "Page with body";
    const pageUrl = "page-with-body";
    const bodyPage = faker.lorem.paragraphs(3);
    const paragraphs = bodyPage.split("\n");
    initUser();
    //GIVEN
    pageObject.navigateToUrl("ghost/#/pages");
    //WHEN
    pageObject.createNewPage();
    //AND
    pageObject.writePageTitle(title);
    //AND
    pageObject.writeBodyText(bodyPage);
    //AND
    pageObject.publish();
    pageObject.publishContinue();
    pageObject.confirmPublish();
    //AND
    pageObject.navigateToUrl(`${pageUrl}`);
    //THEN
    paragraphs.forEach((paragraph) => {
      pageObject.findBodyText(paragraph);
    });
  });

  //E019.2: Publicar una página en con cuerpo de caracteres normales".
  it("E019.2: Publicar una página con cuerpo de caracteres especiales", () => {
    setScenarioId("e019.2");
    const title = "Page with body Special Characters";
    const pageUrl = "page-with-body-special-characters";
    const bodyPage = createEmojiParagraphs(3, 180);
    const paragraphs = bodyPage.split("\n");
    initUser();
    //GIVEN
    pageObject.navigateToUrl("ghost/#/pages");
    //WHEN
    pageObject.createNewPage();
    //AND
    pageObject.writePageTitle(title);
    //AND
    pageObject.writeBodyText(bodyPage);
    //AND
    pageObject.publish();
    pageObject.publishContinue();
    pageObject.confirmPublish();
    //AND
    pageObject.navigateToUrl(`${pageUrl}`);
    //THEN
    paragraphs.forEach((paragraph) => {
      pageObject.findBodyText(paragraph);
    });
  });

  // E019.3: Editar el cuerpo de una página publicada.
  it("E019.3: Editar el cuerpo de una página publicada", () => {
    setScenarioId("e019.3");
    const title = "update body";
    const pageUrl = "update-body/";
    const initialBody = faker.lorem.paragraphs(3);
    const updatedBody = faker.lorem.paragraphs(3);
    const paragraphs = updatedBody.split("\n");

    const status = "Published";
    initUser();
    //GIVEN
    pageObject.navigateToUrl("ghost/#/pages");
    //WHEN
    pageObject.createNewPage();
    //AND
    pageObject.writePageTitle(title);
    //AND
    pageObject.writeBodyText(initialBody);
    //AND
    pageObject.publish();
    pageObject.publishContinue();
    pageObject.confirmPublish();
    pageObject.closePublishFlow();
    //AND
    pageObject.navigateToUrl("ghost/#/pages");
    //AND
    pageObject.clickPublishedPage(title, status);
    //AND
    pageObject.writeBodyText(updatedBody);
    //AND
    pageObject.updatePage();

    // THEN
    pageObject.navigateToUrl(`${pageUrl}`);
    paragraphs.forEach((paragraph) => {
      pageObject.findBodyText(paragraph);
    });
  });

  it("E020.1: Crear una página con url válido", () => {
    setScenarioId("e020.1");
    const title = "Page with url";
    const pageUrl = faker.lorem.slug(3);
    initUser();
    //GIVEN
    pageObject.navigateToUrl("ghost/#/pages");
    //WHEN
    pageObject.createNewPage();
    //AND
    pageObject.writePageTitle(title);
    //AND
    pageObject.clickSideMenu();
    pageObject.writeCustomSlug(pageUrl);
    pageObject.clickSideMenu();
    //AND
    pageObject.publish();
    pageObject.publishContinue();
    pageObject.confirmPublish();
    //AND
    pageObject.navigateToUrl(`${pageUrl}`);
    //THEN
    pageObject.validatePublishedPageExists(title);
  });

  //E020.2: Intentar crear una página con url NO válido
  it("E020.2: Crear una página con url NO válido", () => {
    setScenarioId("e020.2");
    const title = "Page with url";
    const pageUrl = "%%&/%(%&/#";

    initUser();
    //GIVEN
    pageObject.navigateToUrl("ghost/#/pages");
    //WHEN
    pageObject.createNewPage();
    //AND
    pageObject.writePageTitle(title);
    //AND
    pageObject.clickSideMenu();
    pageObject.writeCustomSlug(pageUrl);
    pageObject.clickSideMenu();

    //THEN
    pageObject.checkIfResourceAlertExists();
  });

  // E020.3: Editar la url de una página publicada.
  it("E020.3: Editar la url de una página publicada", () => {
    setScenarioId("e020.3");
    const title = "Page with updated url";
    const pageUrl = faker.lorem.slug(3);
    const updatedUrl = faker.lorem.slug(3);
    initUser();
    //GIVEN
    pageObject.navigateToUrl("ghost/#/pages");
    //WHEN
    pageObject.createNewPage();
    //AND
    pageObject.writePageTitle(title);
    //AND
    pageObject.clickSideMenu();
    pageObject.writeCustomSlug(pageUrl);
    pageObject.clickSideMenu();
    //AND
    pageObject.publish();
    pageObject.publishContinue();
    pageObject.confirmPublish();
    //AND
    pageObject.navigateToUrl(`${pageUrl}`);
    //AND
    pageObject.validatePublishedPageExists(title);
    //AND
    pageObject.navigateToUrl("ghost/#/pages");
    //AND
    pageObject.clickPublishedPage(title, "Published");

    //AND
    pageObject.clickSideMenu();
    pageObject.writeCustomSlug(updatedUrl);
    pageObject.clickSideMenu();

    //AND
    pageObject.navigateToUrl(`${updatedUrl}`);
    //THEN
    pageObject.validatePublishedPageExists(title);
  });

  //E021.1: Agendar una página y verificar su estado en el listado de páginas como "Scheduled"
  it("E021.1: Agendar una página y verificar su estado en el listado de páginas como 'Scheduled'", () => {
    setScenarioId("e021.1");
    const title = "Schedule page";
    const status = "Scheduled";
    // Between two specific dates

    const date = faker.date.future();
    const formattedDate = date.toISOString().split("T")[0]; // e.g. "2025-10-22"
    const formattedTime = date.toTimeString().slice(0, 5); // "HH:MM"

    initUser();

    //GIVEN
    pageObject.navigateToUrl("ghost/#/pages");
    //WHEN
    pageObject.createNewPage();
    //AND
    pageObject.writePageTitle(title);
    //AND
    pageObject.schedule();
    pageObject.scheduleContinue();

    pageObject.configSchedule(formattedDate, formattedTime);
    //AND
    pageObject.confirmSchedule();
    //AND
    pageObject.confirmSchedulePublish();
    //AND
    pageObject.closeScheduleFlow();

    //THEN
    pageObject.validateTitleAndStatus(title, status);
  });

  //E021.2: Tratar de agendar una página sin fecha válida
  it("E021.2: Tratar de agendar una página sin fecha válida", () => {
    setScenarioId("e021.2");
    const title = "Schedule page invalid";
    const status = "Scheduled";
    // Between two specific dates

    const wrongDate = faker.number.int(99999999);
    const date = faker.date.future();
    const formattedTime = date.toTimeString().slice(0, 5); // "HH:MM"

    initUser();

    //GIVEN
    pageObject.navigateToUrl("ghost/#/pages");
    //WHEN
    pageObject.createNewPage();
    //AND
    pageObject.writePageTitle(title);
    //AND
    pageObject.schedule();
    pageObject.scheduleContinue();
    pageObject.configSchedule(wrongDate, formattedTime);

    //THEN
    pageObject.checkScheduleError();
  });
 
  it("E021.3: Intentar agendar una página con una fecha pasada", () => {
    setScenarioId("e021.3");
    const title = "Schedule page";
    const status = "Scheduled";
    // Between two specific dates

    const date = faker.date.past();
    const formattedDate = date.toISOString().split("T")[0]; // e.g. "2025-10-22"
    const formattedTime = date.toTimeString().slice(0, 5); // "HH:MM"
    const today = formatToReadable(new Date());
    initUser();

    //GIVEN
    pageObject.navigateToUrl("ghost/#/pages");
    //WHEN
    pageObject.createNewPage();
    //AND
    pageObject.writePageTitle(title);
    //AND
    pageObject.schedule();
    pageObject.scheduleContinue();
    pageObject.configSchedule(formattedDate, formattedTime);
    pageObject.confirmSchedule();

    //THEN
    pageObject.checkScheduleDate(today);
    //AND
    pageObject.confirmSchedulePublish();
    //AND
    pageObject.closeScheduleFlow();
    //AND
    pageObject.validateTitleAndStatus(title, status);
  });

  // E023.1: Publicar una página con cuerpo tipo HTML
  it("E023.1: Publicar una página con cuerpo tipo HTML", () => {
    setScenarioId("e023.1");
    const title = "Page with HTML";
    const pageUrl = "page-with-html";
    const bodyPage = `<h1>${faker.lorem.sentence(3)}</h1>
                      <p>${faker.lorem.paragraph(3)}</p>`;

    initUser();
    //GIVEN
    pageObject.navigateToUrl("ghost/#/pages");
    //WHEN
    pageObject.createNewPage();
    //AND
    pageObject.writePageTitle(title);
    //AND
    pageObject.selectPageContent("HTML");
    pageObject.insertHTMLContent(bodyPage);
    //AND
    pageObject.publish();
    pageObject.publishContinue();
    pageObject.confirmPublish();
    //AND
    pageObject.navigateToUrl(`${pageUrl}`);
    //THEN
    pageObject.checkHTMLContent(bodyPage);
  });

  //E023.2: Editar una página con cuerpo tipo HTML
  it("E023.2: Editar una página con cuerpo tipo HTML", () => {
    setScenarioId("e023.2");
    const title = "Page with HTML";
    const pageUrl = "page-with-html";
    const titleHtml = faker.lorem.sentence(3);
    const paragraph1 = faker.lorem.paragraph(3);
    const paragraph2 = faker.lorem.paragraph(3);
    const bodyPage = `<div><h1>${titleHtml}</h1>\n<p>${paragraph1}</p></div>`;

    const updatedBody = `\n<div><p>${paragraph2}</p></div>`;
    initUser();
    //GIVEN
    pageObject.navigateToUrl("ghost/#/pages");
    //WHEN
    pageObject.createNewPage();
    //AND
    pageObject.writePageTitle(title);
    //AND
    pageObject.selectPageContent("HTML");
    pageObject.insertHTMLContent(bodyPage);
    //AND
    pageObject.publish();
    pageObject.publishContinue();
    pageObject.confirmPublish();
    //AND
    pageObject.navigateToUrl(`${pageUrl}`);
    //AND
    pageObject.checkHTMLContent(titleHtml);
    //AND
    pageObject.navigateToUrl("ghost/#/pages");
    pageObject.clickPublishedPage(title, "Published");

    //AND
    pageObject.clickEditInnerContent("HTML");
    pageObject.insertHTMLContent(updatedBody);

    //THEN
    pageObject.updatePage();
    pageObject.navigateToUrl(`${pageUrl}`);
    //AND
    pageObject.checkHTMLContent(titleHtml);
  });

  it("E024.1: Publicar una página con cuerpo tipo MARKDOWN", () => {
    setScenarioId("e024.1");
    const title = "Page with Markdown";
    const pageUrl = "page-with-markdown ";
    const titleMd = faker.lorem.sentence(3);
    const enphasisMd = faker.lorem.paragraph(3);

    const bodyPage = `# ${titleMd}\n\n*${enphasisMd}*`;

    initUser();
    //GIVEN
    pageObject.navigateToUrl("ghost/#/pages");
    //WHEN
    pageObject.createNewPage();
    //AND
    pageObject.writePageTitle(title);
    //AND
    pageObject.selectPageContent("MD");
    pageObject.insertMDContent(bodyPage);
    //AND
    pageObject.publish();
    pageObject.publishContinue();
    pageObject.confirmPublish();
    //THEN
    pageObject.navigateToUrl(`${pageUrl}`);
    //AND
    pageObject.checkMDContent(titleMd, enphasisMd);
  });

  //E024.2: Editar una página con cuerpo tipo MARKDOWN
  it("E023.2: Editar una página con cuerpo tipo MARKDOWN", () => {
    setScenarioId("e023.2");
    const title = "Page with Markdown";
    const pageUrl = "page-with-markdown";
    const titleMd = faker.lorem.sentence(3);
    const enphasisMd = faker.lorem.paragraph(3);

    const bodyPage = `# ${titleMd}\n\n*${enphasisMd}*`;

    initUser();
    //GIVEN
    pageObject.navigateToUrl("ghost/#/pages");
    //WHEN
    pageObject.createNewPage();
    //AND
    pageObject.writePageTitle(title);
    //AND
    pageObject.selectPageContent("MD");
    pageObject.insertMDContent(bodyPage);
    //AND
    pageObject.publish();
    pageObject.publishContinue();
    pageObject.confirmPublish();
    //AND
    pageObject.navigateToUrl(`${pageUrl}`);
    //AND
    pageObject.checkMDContent(titleMd, enphasisMd);
    //THEN
    pageObject.navigateToUrl("ghost/#/pages");
    pageObject.clickPublishedPage(title, "Published");
  });

  //E025.1: Publicar una página con BOTÓN
  it("E025.1: Publicar una página con BOTÓN", () => {
    setScenarioId("e025.1");
    const title = "Page with button";
    const pageUrl = "page-with-button";
    const buttonText = faker.lorem.word();
    const buttonLink = faker.internet.url();

    initUser();
    //GIVEN
    pageObject.navigateToUrl("ghost/#/pages");
    //WHEN
    pageObject.createNewPage();
    //AND
    pageObject.writePageTitle(title);
    //AND
    pageObject.selectPageContent("BTN");
    pageObject.insertButtonContent(buttonText, buttonLink);
    //AND
    pageObject.publish();
    pageObject.publishContinue();
    pageObject.confirmPublish();
    //AND
    pageObject.navigateToUrl(`${pageUrl}`);
    //THEN
    pageObject.checkButtonContent(buttonText, buttonLink);
  });

  //E025.2: Publicar botón con caracteres especiales
  it("E025.2: Publicar botón con caracteres especiales", () => {
    setScenarioId("e025.2");
    const title = "Page with button";
    const pageUrl = "page-with-button";
    const buttonText = createEmojiParagraphs(1, 20);
    const buttonLink = faker.internet.url();

    initUser();
    //GIVEN
    pageObject.navigateToUrl("ghost/#/pages");
    //WHEN
    pageObject.createNewPage();
    //AND
    pageObject.writePageTitle(title);
    //AND
    pageObject.selectPageContent("BTN");
    pageObject.insertButtonContent(buttonText, buttonLink);
    //AND
    pageObject.publish();
    pageObject.publishContinue();
    pageObject.confirmPublish();
    //AND
    pageObject.navigateToUrl(`${pageUrl}`);
    //THEN
    pageObject.checkButtonContent(buttonText, buttonLink);
  });
  
  //E025.3: Publicar botón con texto largo
  it("E025.3: Publicar botón largo", () => {
    setScenarioId("e025.3");
    const title = "Page with button";
    const pageUrl = "page-with-button";
    const buttonText = faker.lorem.paragraph(10);
    const buttonLink = faker.internet.url();

    initUser();
    //GIVEN
    pageObject.navigateToUrl("ghost/#/pages");
    //WHEN
    pageObject.createNewPage();
    //AND
    pageObject.writePageTitle(title);
    //AND
    pageObject.selectPageContent("BTN");
    pageObject.insertButtonContent(buttonText, buttonLink);
    //AND
    pageObject.publish();
    pageObject.publishContinue();
    pageObject.confirmPublish();
    //AND
    pageObject.navigateToUrl(`${pageUrl}`);
    //THEN
    pageObject.checkButtonContent(buttonText, buttonLink);
  });
  

  //E026.1: Actualizar fecha de publicación
  it("E026.1: Actualizar fecha de publicación", () => {
    setScenarioId("e026.1");
    const title = "Update publish date";
    const status = "Published";
    const date = faker.date.past();
    const formattedDate = date.toISOString().split("T")[0]; // e.g. "2025-10-22"
    //const formattedTime = date.toTimeString().slice(0, 5); // "HH:MM"

    initUser();
    //GIVEN
    pageObject.navigateToUrl("ghost/#/pages");
    //WHEN
    pageObject.createNewPage();
    //AND
    pageObject.writePageTitle(title);
    pageObject.clickSideMenu();
    //AND
    pageObject.writeCustomPublishDate(formattedDate);
    //AND
    pageObject.clickSideMenu();

    //AND
    pageObject.publish();
    pageObject.publishContinue();
    pageObject.confirmPublish();
    pageObject.closePublishFlow();

    //THEN
    pageObject.validateTitleStatusAndDate(title, status, formatToReadable(date));
  });

  //E026.2: Ingresar fecha errónea
  it("E026.2: Ingresar fecha errónea", () => {
    setScenarioId("e026.2");
    const title = "Update publish date";
    const wrongDate = faker.number.int(99999999);

    initUser();
    //GIVEN
    pageObject.navigateToUrl("ghost/#/pages");
    //WHEN
    pageObject.createNewPage();
    //AND
    pageObject.writePageTitle(title);
    pageObject.clickSideMenu();
    //AND
    pageObject.writeCustomPublishDate(wrongDate);   

    //THEN
    pageObject.checkPublishDateError();
  });
  
  //E026.3: Actualizar hora de publicación
  it("E026.3: Actualizar hora de publicación", () => {
    setScenarioId("e026.3");
    const title = "Update publish date";
    const status = "Published";
    const date = faker.date.past();
    const formattedDate = date.toISOString().split("T")[0]; 
    const formattedTime = date.toTimeString().slice(0, 5); 

    initUser();
    //GIVEN
    pageObject.navigateToUrl("ghost/#/pages");
    //WHEN
    pageObject.createNewPage();
    //AND
    pageObject.writePageTitle(title);
    pageObject.clickSideMenu();
    //AND
    pageObject.writeCustomPublishDate(formattedDate);
    pageObject.writeCustomPublishHour(formattedTime);
    pageObject.clickSideMenu();

    //AND
    pageObject.publish();
    pageObject.publishContinue();
    pageObject.confirmPublish();
    pageObject.closePublishFlow();

    //THEN
    pageObject.validateTitleStatusAndDate(title, status, formattedTime);
  });
  
  //E026.4: Ingresar hora errónea
  it("E026.4: Ingresar hora errónea", () => {
    setScenarioId("e026.4");
    const title = "Update publish date";
    const wrongTime = faker.number.int(99999999);

    initUser();
    //GIVEN
    pageObject.navigateToUrl("ghost/#/pages");
    //WHEN
    pageObject.createNewPage();
    //AND
    pageObject.writePageTitle(title);
    pageObject.clickSideMenu();
    //AND
    pageObject.writeCustomPublishHour(wrongTime);   

    //THEN
    pageObject.checkPublishHourError();
  });

  //E027.1: Quitar publicación a una página publicada y moverse al estado "Draft".
  it("E027.1: Quitar una página publicada", () => {
    setScenarioId('e027');
    const title = faker.lorem.sentence(3);
    const status = "Draft";

    initUser();

    //GIVEN
    pageObject.navigateToUrl("ghost/#/pages");
    //WHEN
    pageObject.createNewPage();
    //AND
    pageObject.writePageTitle(title);
    //AND
    pageObject.publish();
    pageObject.publishContinue();
    pageObject.confirmPublish();
    pageObject.closePublishFlow();
  
    //AND
    //pageObject.clickPublishedPage(title, "Published");
    pageObject.unpublishByTitle(title);

    //THEN
    pageObject.navigateToUrl("ghost/#/pages");    
    pageObject.validateTitleAndStatus(title, status);
  });

  //E028.1: Desagendar página y moverse al estado "Draft"
  it("Debería quitar una página publicada", () => {
    setScenarioId('e021');
    const title = faker.lorem.sentence(3);
    const status = "Draft";

    initUser();

    //GIVEN
    pageObject.navigateToUrl("ghost/#/pages");
    //WHEN
    pageObject.createNewPage();
    //AND
    pageObject.writePageTitle(title);

    //AND
    pageObject.schedule();
    pageObject.scheduleContinue();
    pageObject.confirmSchedule();
    pageObject.confirmSchedulePublish();
    pageObject.closeScheduleFlow();

    //THEN
    pageObject.unscheduleByTitle(title);

    pageObject.navigateToUrl("ghost/#/pages");    
    pageObject.validateTitleAndStatus(title, status);
  });
});


const formatToReadable = (dateStr) => {
  const date = new Date(dateStr);
  const day = date.getDate();
  const capitalizeFirstLetter = (str) =>
    str.charAt(0).toUpperCase() + str.slice(1);
  const month = capitalizeFirstLetter(
    date.toLocaleString("default", { month: "short" })
  ); // "May"
  const year = date.getFullYear();
  return `${day} ${month} ${year}`;
};

function createEmojiParagraphs(paragraphCount = 3, paragraphLength = 200) {
  const emojis = [
    "😀",
    "🔥",
    "💡",
    "🎉",
    "🚀",
    "😎",
    "💻",
    "❤️",
    "🌟",
    "🍕",
    "😅",
    "😂",
    "🥳",
  ];
  const symbols = [
    "!",
    "@",
    "#",
    "$",
    "%",
    "^",
    "&",
    "*",
    "(",
    ")",
    "-",
    "_",
    "=",
    "+",
    "~",
  ];

  const paragraphs = [];

  for (let i = 0; i < paragraphCount; i++) {
    let paragraph = "";
    while (paragraph.length < paragraphLength) {
      const word = faker.lorem.word();
      const emoji = faker.helpers.arrayElement(emojis);
      const symbol = faker.helpers.arrayElement(symbols);
      paragraph += `${word}${emoji}${symbol} `;
    }
    paragraphs.push(paragraph.trim().slice(0, paragraphLength));
  }

  return paragraphs.join("\n");
}
