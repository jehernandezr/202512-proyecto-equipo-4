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
     setScenarioId('e017.1');
     const title = faker.string.alpha({ length: 255 });
     const status = "Draft";
     initUser();
     pageObject.navigateToUrl("ghost/#/pages")
     pageObject.createNewPage()
     pageObject.writePageTitle(title)
     pageObject.navigateToUrl("ghost/#/pages");
     pageObject.validateTitleAndStatus(title, status)
   });

  // E017.2: Publicar una página con título mayor a 255 caracteres.
  it("E017.2: Publicar una página con título mayor a 255", () => {
     setScenarioId('e017.2');
     const title = faker.string.alpha({ length: 255 })
     initUser();
     //GIVEN
     pageObject.navigateToUrl("ghost/#/pages");
     //WHEN
     pageObject.createNewPage();
     //AND
     pageObject.writePageTitle(title);
     //AND
     pageObject.writePageTitle(`a`); //Caracter extra
     //AND
     pageObject.publish();
     //THEN
     pageObject.getTitleAlertError()
   });

  // E017.3: Publicar una página con título cadena vacía".
  it("E017.3: Publicar una página con título cadena vacía", () => {
  setScenarioId('e017.3');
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
//E018.1: Publicar una página en con imagen válida".
  it("E018.1: Publicar una página con imagen válida", () => {
    setScenarioId('e018.1');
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
   const paragraphs = bodyPage.split("\n" );
   initUser();
   //GIVEN
   pageObject.navigateToUrl("ghost/#/pages" );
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
   pageObject.navigateToUrl(`${pageUrl}` );
   //THEN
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
});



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
