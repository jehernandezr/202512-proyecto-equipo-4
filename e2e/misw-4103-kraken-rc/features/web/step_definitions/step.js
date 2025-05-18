const { Given, When, Then } = require("@cucumber/cucumber");
let expect;
import("chai").then((chai) => {
  expect = chai.expect;
});
const fs = require("fs");
const path = require("path");
const TagPage = require("../../../pageObject/Tag");
const AdminRegisterPage = require("../../../pageObject/AdminRegister");
const updatedTagName = "Tag-Actualizado";

/**
 * LOGIN GENÉRICO DE GHOST (USADO POR TODOS LOS ESCENARIOS Y FUNCIONALIDADES)
 * TEMPORAL MIENTRAS SE IMPLEMENTA TESTCONTAINERS PARA LA V4.5.0
 */
Given(
  "I login to Ghost with user {kraken-string} and password {kraken-string}",
  async function (user, password) {
    const loginForm = await this.driver.$("form#login");
    await loginForm.waitForDisplayed({ timeout: 10000 });

    const emailInput = await this.driver.$('input[name="identification"]');
    await emailInput.waitForDisplayed({ timeout: 5000 });
    await emailInput.setValue(user);

    const passwordInput = await this.driver.$('input[name="password"]');
    await passwordInput.waitForDisplayed({ timeout: 5000 });
    await passwordInput.setValue(password);

    const loginButton = await this.driver.$("button.login.gh-btn");
    await loginButton.waitForClickable({ timeout: 5000 });
    await loginButton.click();
  }
);

Given("I navigate to page as loged admin", async function () {
  await new AdminRegisterPage(this.driver, this.apiUrl).goToAdminPage();
});

/**
 * PASO PARA ESTABLECER EL ID DE LA ESCENA
 */
Given("I set the screenshot id to {string}", function (id) {
  this.scenarioId = id.toLowerCase();
});

/**
 * PASOS PARA VER LOS TAGS
 */
When("I click on the tags menu", async function () {
  await new TagPage(this.driver).goToTagsMenu();
});

/**
 * PASOS PARA CREAR UN NUEVO TAG
 */
When("I click on the new tag button", async function () {
  await new TagPage(this.driver).clickNewTagButton();
});

When("I enter tag name {string}", async function (name) {
  await new TagPage(this.driver).enterName(name);
});

When("I enter tag color {string}", async function (color) {
  await new TagPage(this.driver).enterColor(color);
});

When("I enter tag slug {string}", async function (slug) {
  await new TagPage(this.driver).enterSlug(slug);
});

When("I enter tag description {string}", async function (description) {
  await new TagPage(this.driver).enterDescription(description);
});

When("I click save tag button", async function () {
  await new TagPage(this.driver).save();
});

/**
 * PASO PARA MODIFICAR UN TAG EXISTENTE
 */
When("I click on the tag named {string}", async function (name) {
  await new TagPage(this.driver).clickTagByName(name);
});

/**
 * ELIMINACIÓN DE TAG
 */
When("I click delete tag button", async function () {
  await new TagPage(this.driver).delete();
});

When("I confirm delete tag", async function () {
  await new TagPage(this.driver).confirmDelete();
});

/**
 * VERIFICACIÓN DE PRESENCIA/AUSENCIA DE TAG
 */
Then("I should see the tag {string} in the tag list", async function (name) {
  await new TagPage(this.driver).assertTagExists(name);
});

Then(
  "I should see the internal tag {string} in the tag list",
  async function (name) {
    await new TagPage(this.driver).assertInternalTagExists(name);
  }
);

Then(
  "I should not see the tag {string} in the tag list",
  async function (name) {
    await new TagPage(this.driver).assertTagNotExists(name);
  }
);

/**
 * PASO PARA VER UN TAG INTERNO
 */
When("I go to the internal tags section", async function () {
  await new TagPage(this.driver).goToInternalTags();
});

/**
 * PASO PARA VERIFICAR QUE EL COLOR DEL TAG ES INVÁLIDO
 */
Then("I should see the invalid tag color error", async function () {
  await new TagPage(this.driver).assertInvalidColorError();
});

Then("I should see the tag name required error", async function () {
  const text = await new TagPage(this.driver).assertNameRequiredError();
  expect(text).to.include("You must specify a name for the tag");
});

When("I enter random tag slug", async function () {
  const random = Math.floor(Math.random() * 1000000)
    .toString()
    .padStart(6, "0");
  const slug = `tag-${random}`;
  this.generatedSlug = slug;
  await new TagPage(this.driver).enterSlug(slug);
});

When("I enter random tag description", async function () {
  const random = Math.random().toString(36).substring(2, 10);
  const description = `Descripción aleatoria ${random}`;
  this.generatedDescription = description;
  await new TagPage(this.driver).enterDescription(description);
});

When("I create tags from Mockaroo fixture", async function () {
  const filePath = path.join(
    __dirname,
    "..",
    "..",
    "data",
    "mockaroo_tags.json"
  );
  const json = fs.readFileSync(filePath);
  const tags = JSON.parse(json);
  const tagPage = new TagPage(this.driver);

  for (const tag of tags) {
    await tagPage.goToTagsMenu();
    await this.driver.pause(1000);
    await tagPage.clickNewTagButton();
    await this.driver.pause(1000);
    await tagPage.enterName(tag.name);
    await tagPage.enterColor(tag.color);
    await tagPage.enterSlug(tag.slug);
    await tagPage.enterDescription(tag.description);
    await this.driver.pause(1000);
    await tagPage.save();
    await this.driver.pause(1000);
  }

  this.createdTags = tags.map((t) => t.name);
});

Then(
  "I should see all tags from Mockaroo fixture in the tag list",
  async function () {
    const filePath = path.join(
      __dirname,
      "..",
      "..",
      "data",
      "mockaroo_tags.json"
    );
    const json = fs.readFileSync(filePath);
    const tags = JSON.parse(json);
    const tagPage = new TagPage(this.driver);

    await tagPage.goToTagsMenu();

    for (const tag of tags) {
      await tagPage.assertTagExists(tag.name);
    }
  }
);

When("I update tag fields with random values", async function () {
  const tagPage = new TagPage(this.driver);

  const rand = Math.random().toString(36).substring(2, 8);
  const randomName = `Tag-${rand}`;
  const randomSlug = `slug-${rand}`;
  const randomDescription = `Descripción generada ${rand}`;
  const randomColor = Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, "0");

  this.updatedTagName = randomName;

  await tagPage.enterName(randomName);
  await tagPage.enterDescription(randomDescription);
  await tagPage.enterColor(randomColor);
  await tagPage.enterSlug(randomSlug);

  await tagPage.save();
});

Then("I should see the updated tag in the tag list", async function () {
  const tagPage = new TagPage(this.driver);
  await tagPage.assertTagExists(this.updatedTagName);
});

Then(
  "I should see two tags with slug prefix {string}",
  async function (slugPrefix) {
    const tagPage = new TagPage(this.driver);
    await tagPage.goToTagsMenu();
    const slugs = await tagPage.getAllTagSlugs();
    const matches = slugs.filter((slug) => slug.startsWith(slugPrefix));
    expect(matches.length).to.be.at.least(2);
  }
);

When("I create 2 tags from Mockaroo fixture", async function () {
  const filePath = path.join(
    __dirname,
    "..",
    "..",
    "data",
    "mockaroo_tags_2.json"
  );
  const json = fs.readFileSync(filePath);
  const tags = JSON.parse(json);
  const tagPage = new TagPage(this.driver);

  this.createdTags = [];

  for (const tag of tags) {
    await tagPage.goToTagsMenu();
    await tagPage.clickNewTagButton();
    await tagPage.enterName(tag.name);
    await tagPage.enterColor(tag.color);
    await tagPage.enterSlug(tag.slug);
    await tagPage.enterDescription(tag.description);
    await tagPage.save();
    await this.driver.pause(1000);
    this.createdTags.push(tag.name);
  }
});

When("I delete created tags from Mockaroo fixture", async function () {
  const tagPage = new TagPage(this.driver);

  for (const tagName of this.createdTags) {
    await tagPage.goToTagsMenu();
    await tagPage.clickTagByName(tagName);
    await tagPage.delete();
    await tagPage.confirmDelete();
    await this.driver.pause(1000);
  }
});

Then("I should not see the created tags in the tag list", async function () {
  const tagPage = new TagPage(this.driver);
  await tagPage.goToTagsMenu();

  for (const tagName of this.createdTags) {
    const exists = await tagPage.tagExists(tagName);
    expect(exists).to.be.false;
  }
});

When("I create a tag with 191 characters in the name", async function () {
  const tagPage = new TagPage(this.driver);
  const longName = "T".repeat(191);

  this.longTagName = longName;

  await tagPage.goToTagsMenu();
  await tagPage.clickNewTagButton();
  await tagPage.enterName(longName);
  await tagPage.enterColor("ff6600");
  await tagPage.enterSlug("tag-e003-6");
  await tagPage.enterDescription("Tag con nombre largo para E003.6");
  await tagPage.save();
  await tagPage.goToTagsMenu();
  await tagPage.assertTagExists(longName);
});

When("I delete the long-named tag", async function () {
  const tagPage = new TagPage(this.driver);
  await tagPage.clickTagByName(this.longTagName);
  await tagPage.delete();
  await tagPage.confirmDelete();
});

Then("I should not see the long-named tag in the tag list", async function () {
  const tagPage = new TagPage(this.driver);
  await tagPage.goToTagsMenu();
  const exists = await tagPage.tagExists(this.longTagName);
  expect(exists).to.be.false;
});

When("I create an internal tag with a slug containing symbols", async function () {
  const tagPage = new TagPage(this.driver);

  const randomSlugWithSymbols = tagPage.generateRandomSlugWithSymbols();
  const tagName = "#Interno E004.2";

  this.originalSlug = randomSlugWithSymbols;
  this.tagName = tagName;

  await tagPage.goToTagsMenu();
  await tagPage.clickNewTagButton();
  await tagPage.enterName(tagName);
  await tagPage.enterSlug(randomSlugWithSymbols);
  await tagPage.enterColor("ff6600");
  await tagPage.enterDescription("Tag interno con slug inválido (simbolizado)");
  await tagPage.save();
});

Then("I should see that the slug of the internal tag is sanitized", async function () {
  const tagPage = new TagPage(this.driver);
  await tagPage.goToTagsMenu();
  await tagPage.goToInternalTags();
  await tagPage.clickTagByName(this.tagName);

  const currentSlug = await tagPage.getSlugValue();
  expect(currentSlug).to.equal("tag"); // Not the original slug
});

Then("I should see the internal tag with slug {string} in the list", async function (slug) {
  const tagPage = new TagPage(this.driver);
  await tagPage.goToTagsMenu();
  await tagPage.goToInternalTags();
  const exists = await tagPage.tagSlugExists(slug);
  expect(exists).to.be.true;
});

When("I create 3 tags from Mockaroo fixture", async function () {
  const filePath = path.join(
    __dirname,
    "..",
    "..",
    "data",
    "mockaroo_internal.json"
  );
  const json = fs.readFileSync(filePath);
  const tags = JSON.parse(json);
  const tagPage = new TagPage(this.driver);

  this.createdTags = [];

  for (const tag of tags) {
    await tagPage.goToTagsMenu();
    await tagPage.clickNewTagButton();
    await tagPage.enterName(tag.name);
    await tagPage.enterColor(tag.color);
    await tagPage.enterSlug(tag.slug);
    await tagPage.enterDescription(tag.description);
    await tagPage.save();
    await this.driver.pause(1000);
    this.createdTags.push(tag.name);
  }
});

Then("I should see all internal tags from Mockaroo fixture in the tag list", async function () {
  const tagPage = new TagPage(this.driver);
  await tagPage.goToTagsMenu();
  await tagPage.goToInternalTags();

  for (const name of this.createdTags) {
    const exists = await tagPage.tagExists(name);
    expect(exists).to.be.true;
  }
});
