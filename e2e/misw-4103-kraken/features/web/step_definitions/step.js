const { Given, When, Then } = require("@cucumber/cucumber");
const expect = require("chai").expect;
const TagPage = require('../../../pageObject/Tag');

/**
 * LOGIN GENÉRICO DE GHOST (USADO POR TODOS LOS ESCENARIOS Y FUNCIONALIDADES)
 */
Given('I login to Ghost with user {kraken-string} and password {kraken-string}', async function (user, password) {
  const emailInput = await this.driver.$('#identification');
  await emailInput.setValue(user);

  const passwordInput = await this.driver.$('#password');
  await passwordInput.setValue(password);

  const loginButton = await this.driver.$('.login.gh-btn');
  await loginButton.click();

  await this.driver.pause(1000);
});

/**
 * PASOS PARA VER LOS TAGS
 */
When('I click on the tags menu', async function () {
  await new TagPage(this.driver).goToTagsMenu();
});

/**
 * PASOS PARA CREAR UN NUEVO TAG
 */
When('I click on the new tag button', async function () {
  await new TagPage(this.driver).clickNewTagButton();
});

When('I enter tag name {string}', async function (name) {
  await new TagPage(this.driver).enterName(name);
});

When('I enter tag color {string}', async function (color) {
  await new TagPage(this.driver).enterColor(color);
});

When('I enter tag slug {string}', async function (slug) {
  await new TagPage(this.driver).enterSlug(slug);
});

When('I enter tag description {string}', async function (description) {
  await new TagPage(this.driver).enterDescription(description);
});

When('I click save tag button', async function () {
  await new TagPage(this.driver).save();
});

/**
 * PASO PARA MODIFICAR UN TAG EXISTENTE
 */
When('I click on the tag named {string}', async function (name) {
  await new TagPage(this.driver).clickTagByName(name);
});

/**
 * ELIMINACIÓN DE TAG
 */
When('I click delete tag button', async function () {
  await new TagPage(this.driver).delete();
});

When('I confirm delete tag', async function () {
  await new TagPage(this.driver).confirmDelete();
});

/**
 * VERIFICACIÓN DE PRESENCIA/AUSENCIA DE TAG
 */
Then('I should see the tag {string} in the tag list', async function (name) {
  await new TagPage(this.driver).assertTagExists(name);
});

Then('I should not see the tag {string} in the tag list', async function (name) {
  await new TagPage(this.driver).assertTagNotExists(name);
});
