import { TagPage } from "../e2e/pageObject/Tag";
import { AdminRegisterPage } from "../e2e/pageObject/AdminRegister";
import { PostPage } from "./pageObject/Posts";

// const tagPage = new TagPage();

describe("Tags", () => {
  /**
   * @type {TagPage} tagPage - The page object for tags.
   */
  let tagPage;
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
  // beforeEach(() => {
  //   cy.visit("http://localhost:2368/ghost/#/signin");
  //   cy.get("#identification").type("equipo-4@email.com");
  //   cy.get("#password").type("Uniandes123.");
  //   cy.get("button.login").click();
  //   cy.wait(1000);
  // });
  beforeEach(function () {
    cy.task("initContainer").then((url) => {
      cy.log(`Container started with URL: ${url}`);
      Cypress.env("ghostUrl", url);
      adminRegisterPage = new AdminRegisterPage(url);
      tagPage = new TagPage(url);
    });
    cy.fixture("example.json").then((propertiesEnv) => {
      Cypress.env("propertiesEnv", propertiesEnv);
    });
  });

  afterEach(function () {
    cy.task("stopContainer");
  });

  it("E001.1 - Crear tag con datos válidos", () => {
    initUser();
    const scenario = tagPage.prioriScenarios["E001.1"];
    // GIVEN: I navigate to the Ghost admin page and click on the tags menu
    tagPage.goToTags();

    // WHEN: I create a new tag with valid data
    tagPage.clickNewTag();
    tagPage.fillTagForm(
      scenario.name,
      scenario.description,
      scenario.color,
      scenario.slug
    );
    tagPage.save();

    // THEN: I should see the tag in the list of tags
    tagPage.verifyTagExists(scenario.name);
  });

  it("E001.3 - Crear tag con slug con caracteres no permitidos", () => {
    initUser();
    const tagName = "Tag Cypress E001.3";
    const invalidSlug = tagPage.generateInvalidSlug();
    // GIVEN: I navigate to the Ghost admin page and click on the tags menu
    tagPage.goToTags();

    // WHEN: I create a new tag with an invalid slug
    tagPage.clickNewTag();
    tagPage.fillTagForm(
      tagName,
      "Descripción del tag E001.3",
      "ff6600",
      invalidSlug
    );
    tagPage.save();
    tagPage.verifyTagExists(tagName);

    // THEN: I open the tag and verify the slug was sanitized by Ghost
    tagPage.verifySlugSanitized(tagName, invalidSlug);
  });

  it("E001.5 - Crear tag con descripción de 512 caracteres (límite excedido)", () => {
    initUser();
    const scenario = tagPage.prioriScenarios["E001.5"];

    // GIVEN: I navigate to the Ghost admin page and click on the tags menu
    tagPage.goToTags();

    // WHEN: I create a new tag with a too-long description
    tagPage.clickNewTag();
    tagPage.fillTagForm(
      scenario.name,
      scenario.description,
      scenario.color,
      scenario.slug
    );
    tagPage.save();

    // THEN: I should see a validation error due to the long description
    tagPage.verifyDescriptionTooLongError();
  });

  it("E002.1 - Editar nombre, color y descripción", () => {
    initUser();
    const scenario = tagPage.prioriScenarios["E002.1"];
    // GIVEN: I navigate to the Ghost admin page and create the initial tag
    tagPage.goToTags();
    tagPage.clickNewTag();
    tagPage.fillTagForm(
      scenario.originalName,
      scenario.originalDescription,
      scenario.originalColor,
      scenario.originalSlug
    );
    tagPage.save();
    tagPage.verifyTagExists(scenario.originalName);

    // WHEN: I open the tag and edit its values
    tagPage.openTagByName(scenario.originalName);
    tagPage.fillTagForm(
      scenario.updatedName,
      scenario.updatedDescription,
      scenario.updatedColor
    );
    tagPage.save();

    // THEN: I should see the tag with the updated name in the list
    tagPage.verifyTagExists(scenario.updatedName);
  });

  it("E002.3 - Cambiar color por string con caracteres especiales", () => {
    initUser();
    const original = {
      name: "Tag Cypress E002.3",
      slug: "tag-cypress-e002-3",
      description: "Tag creado para ser editado con color inválido",
      color: "ff6600",
    };

    const invalidColor = tagPage.generateSpecialCharactersInvalidColor();

    // GIVEN: I navigate to the Ghost admin page and create a valid tag
    tagPage.goToTags();
    tagPage.clickNewTag();
    tagPage.fillTagForm(
      original.name,
      original.description,
      original.color,
      original.slug
    );
    tagPage.save();
    tagPage.verifyTagExists(original.name);

    // WHEN: I open the tag and change the color to a pseudo-aleatory invalid string
    tagPage.openTagByName(original.name);
    tagPage.fillTagForm(undefined, undefined, invalidColor);
    tagPage.save();

    // THEN: I should see a validation error due to invalid hex color format
    tagPage.verifyInvalidColorError();
  });

  it("E002.5 - Editar con texto naughty en descripción", () => {
    initUser();
    const original = {
      name: "Tag Cypress E002.5",
      slug: "tag-cypress-e002-5",
      description: "Initial description",
      color: "ff6600",
    };

    // GIVEN: I create a valid tag for editing
    tagPage.goToTags();
    tagPage.clickNewTag();
    tagPage.fillTagForm(
      original.name,
      original.description,
      original.color,
      original.slug
    );
    tagPage.save();
    cy.wait(1000);
    tagPage.verifyTagExists(original.name);

    // WHEN: I get a description from Mockaroo and edit the tag
    const postPage = new PostPage();
    postPage.getMockaroo("post_title_naughty").then((response) => {
      const newDescription = response.body[0].title;
      tagPage.openTagByName(original.name);
      tagPage.fillTagForm(original.name, newDescription);
      tagPage.save();

      // THEN: I open the tag again and verify the description is preserved
      tagPage.goToTags();
      tagPage.openTagByName(original.name);
      tagPage.verifyDescriptionEquals(newDescription);
    });
  });

  it("E002.7 - Editar la descripción del tag a más de 500 caracteres", () => {
    initUser();
    const original = {
      name: "Tag Cypress E002.7",
      slug: "tag-cypress-e002-7",
      description: "Initial description",
      color: "ff6600",
    };

    // GIVEN: I create a valid tag for editing
    tagPage.goToTags();
    tagPage.clickNewTag();
    tagPage.fillTagForm(
      original.name,
      original.description,
      original.color,
      original.slug
    );
    tagPage.save();
    cy.wait(1000);
    tagPage.verifyTagExists(original.name);

    // WHEN: I edit the tag with a description longer than 500 characters
    const postPage = new PostPage();
    postPage.getMockaroo("post_title_naughty").then((response) => {
      let base = response.body[0].title;
      let longDescription = base;

      while (longDescription.length <= 520) {
        longDescription += " - " + base;
      }

      tagPage.openTagByName(original.name);
      tagPage.fillTagForm(original.name, longDescription);
      tagPage.save();

      // THEN: I should see the validation error for too long description
      tagPage.verifyDescriptionTooLongError();
    });
  });

  it("E003.2 - Crear y eliminar tag con nombre de 1 carácter", () => {
    initUser();
    // GIVEN: I create a tag with a 1-character name
    const oneCharName = tagPage.generateOneChar();
    const slug = `${oneCharName}`;
    const description = `${oneCharName}`;
    const color = "ff6600";

    tagPage.goToTags();
    tagPage.clickNewTag();
    tagPage.fillTagForm(oneCharName, description, color, slug);
    tagPage.save();
    tagPage.goToTags();
    tagPage.verifyTagExistsInList(oneCharName);

    // WHEN: I delete the tag
    tagPage.openTagByName(oneCharName);
    tagPage.deleteTag();

    // THEN: The tag should not appear in the list
    tagPage.goToTags();
    tagPage.verifyTagNotExists(oneCharName);
  });

  it("E003.4 - Crear y eliminar tag con emoji en el nombre", () => {
    initUser();
    // GIVEN: I create a tag with an emoji in the name
    const randomEmoji = tagPage.generateRandomEmoji();
    const tagName = `${randomEmoji} Tag Emoji`;
    const slug = "tag-emoji";
    const description = "Tag con emoji incluido en el nombre";
    const color = "ff6600";

    tagPage.goToTags();
    tagPage.clickNewTag();
    tagPage.fillTagForm(tagName, description, color, slug);
    tagPage.save();
    tagPage.goToTags();
    tagPage.verifyTagExistsInList(tagName);

    // WHEN: I delete the tag
    tagPage.openTagByName(tagName);
    tagPage.deleteTag();

    // THEN: The tag should no longer appear in the list
    tagPage.goToTags();
    tagPage.verifyTagNotExists(tagName);
  });

  it("E004.1 - Crear tag que inicia con # y verificar que aparece en Internal", () => {
    initUser();
    const tagName = "#Interno Cypress E004.1";
    const description = "Tag interno creado con nombre que inicia con #";
    const color = "ff6600";
    const slug = "interno-e004-1";

    // GIVEN: I navigate to the Ghost admin page and create a new internal tag
    tagPage.goToTags();
    tagPage.clickNewTag();
    tagPage.fillTagForm(tagName, description, color, slug);
    tagPage.save();
    cy.wait(1000);

    // WHEN: I go back to the tags menu and navigate to internal tags
    tagPage.goToTags();
    tagPage.goToInternalTags();

    // THEN: I should see the internal tag in the list
    tagPage.verifyTagExistsInList(tagName);
  });

  it("E004.3 - Crear tag interno con datos de Mockaroo", () => {
    initUser();
    const postPage = new PostPage();

    // WHEN: I get a name and description from Mockaroo
    postPage.getMockaroo("post_title_naughty").then((response) => {
      const resp = response.body[0];
      const name = `#${resp.title.trim()}`;
      const color = "ff6600";

      // GIVEN: I navigate to the Ghost admin page and create the internal tag
      tagPage.goToTags();
      tagPage.clickNewTag();
      tagPage.fillTagForm(name, "description", color, "slug");
      tagPage.save();
      cy.wait(1000);

      // THEN: I go to the internal tags list and verify the new tag appears
      tagPage.goToTags();
      tagPage.goToInternalTags();
      tagPage.verifyTagExistsInList(name);
    });
  });

  it("E004.5 - Crear tag interno con slug duplicado", () => {
    initUser();
    const scenario = tagPage.prioriScenarios["E004.5"];

    // GIVEN: I create the first internal tag with a specific slug
    tagPage.goToTags();
    tagPage.clickNewTag();
    tagPage.fillTagForm(
      scenario.name,
      scenario.description,
      scenario.color,
      scenario.slug
    );
    tagPage.save();
    tagPage.goToTags();
    tagPage.goToInternalTags();
    tagPage.verifyTagExistsInList(scenario.name);

    // WHEN: I create another internal tag with the same slug
    tagPage.goToTags();
    tagPage.clickNewTag();
    tagPage.fillTagForm(
      scenario.name,
      scenario.description,
      scenario.color,
      scenario.slug
    );
    tagPage.save();
    cy.wait(1000);

    // THEN: The new tag should exist with a renamed slug (interno-e004-5-2)
    tagPage.goToTags();
    tagPage.goToInternalTags();
    tagPage.verifyDuplicatedSlug(scenario.slug);
  });

  it("E005.1 - Crear tag con color no hexadecimal", () => {
    initUser();
    const scenario = tagPage.prioriScenarios["E005.1"];

    // GIVEN: I navigate to the Ghost admin page and click on the tags menu
    tagPage.goToTags();
    tagPage.clickNewTag();

    // WHEN: I enter a color that is not a valid hex code
    tagPage.fillTagForm(scenario.name, scenario.description, scenario.color);
    tagPage.save();

    // THEN: I should see the invalid tag color error
    tagPage.verifyInvalidColorError();
  });

  it("E005.3 - Usar color rgb(255,0,0) como valor inválido", () => {
    initUser();
    const tagData = {
      name: "Tag Cypress E005.3",
      slug: "tag-cypress-e005-3",
      description: "Color en formato rgb (no válido)",
      color: tagPage.generateRgbColor(),
    };

    // GIVEN: I navigate to the Ghost admin page and click on the tags menu
    tagPage.goToTags();
    tagPage.clickNewTag();

    // WHEN: I fill the form with rgb() as color format
    tagPage.fillTagForm(
      tagData.name,
      tagData.description,
      tagData.color,
      tagData.slug
    );
    tagPage.save();

    // THEN: I should see a validation error about the color format
    tagPage.verifyInvalidColorError();
  });

  it("E005.5 - Crear tag con color numérico tipo hex", () => {
    initUser();
    const tagData = {
      name: "Tag Cypress E005.5",
      slug: "tag-cypress-e005-5",
      description: "Color en formato numérico válido",
      color: tagPage.generateNumericColorString(),
    };

    // GIVEN: I navigate to the Ghost admin page and click on the tags menu
    tagPage.goToTags();
    tagPage.clickNewTag();

    // WHEN: I fill the tag with color as numeric hex string
    tagPage.fillTagForm(
      tagData.name,
      tagData.description,
      tagData.color,
      tagData.slug
    );
    tagPage.save();

    // THEN: I should see the tag in the list
    tagPage.goToTags();
    tagPage.verifyTagExistsInList(tagData.name);
  });
});
