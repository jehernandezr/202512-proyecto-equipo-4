const { Given, When, Then } = require("@cucumber/cucumber");
const expect = require("chai").expect;

/**
Given("I run this project", async function () {
  let element = await this.driver.$("button");
  return await element.click();
});

When("I click register", async function () {
  let element = await this.driver.$("button.btn.btn-primary");
  return await element.click();
});

When("I click login", async function () {
  let element = await this.driver.$("button.btn.btn-primary");
  return await element.click();
});

When("I enter first name {kraken-string}", async function (firstName) {
  let element = await this.driver.$('input[formcontrolname="firstName"]');
  return await element.setValue(firstName);
});

When("I enter last name {kraken-string}", async function (lastName) {
  let element = await this.driver.$('input[formcontrolname="lastName"]');
  return await element.setValue(lastName);
});

When("I enter username {kraken-string}", async function (username) {
  let element = await this.driver.$('input[formcontrolname="username"]');
  return await element.setValue(username);
});

When("I enter password {kraken-string}", async function (password) {
  let element = await this.driver.$('input[formcontrolname="password"]');
  return await element.setValue(password);
});

Then("a sucess login message should appear", async function () {
  let element = await this.driver.$("h1");
  let actual = await element.getText();
  expect(actual).to.equal("Hi Monitor!");
});
*/

/**
 * LOGIN GENÉRICO DE GHOST (USADO POR TODOS LOS ESCENARIOS)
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
  const element = await this.driver.$('[data-test-nav="tags"]');
  await element.click();
});

/**
 * PASOS PARA CREAR UN NUEVO TAG
 */
When('I click on the new tag button', async function () {
  const button = await this.driver.$('header .view-actions a.gh-btn-primary');
  await button.click();
});

When('I enter tag name {string}', async function (name) {
  const input = await this.driver.$('[data-test-input="tag-name"]');
  await input.setValue(name);
});

When('I enter tag color {string}', async function (color) {
  const input = await this.driver.$('[data-test-input="accentColor"]');
  await input.setValue(color);
});

When('I enter tag slug {string}', async function (slug) {
  const input = await this.driver.$('[data-test-input="tag-slug"]');
  await input.setValue(slug);
});

When('I enter tag description {string}', async function (description) {
  const textarea = await this.driver.$('[data-test-input="tag-description"]');
  await textarea.setValue(description);
});

When('I click save tag button', async function () {
  const button = await this.driver.$('[data-test-button="save"]');
  await button.click();
});

/**
 * PASO PARA MODIFICAR UN TAG EXISTENTE
 */
When('I click on the tag named {string}', async function (tagName) {
  const tagLinks = await this.driver.$$('h3.gh-tag-list-name');
  for (const tag of tagLinks) {
    const text = await tag.getText();
    if (text.trim() === tagName) {
      const parent = await tag.parentElement();
      await parent.click();
      return;
    }
  }
  throw new Error(`Tag with name "${tagName}" not found in the list`);
});

/**
 * VERIFICACIÓN: EL TAG ESTÁ EN LA LISTA
 */
Then('I should see the tag {string} in the tag list', async function (tagName) {
  await this.driver.pause(2000);

  const backLink = await this.driver.$('[data-test-link="tags-back"]');
  await backLink.click();

  await this.driver.pause(1000);

  const tagHeaders = await this.driver.$$('h3.gh-tag-list-name');

  let found = false;
  for (const tag of tagHeaders) {
    const text = await tag.getText();
    if (text.trim() === tagName) {
      found = true;
      break;
    }
  }

  if (!found) {
    throw new Error(`Expected to find tag "${tagName}" in the tag list, but it was not found.`);
  }
});

/**
 * ELIMINACIÓN DE TAG
 */
When('I click delete tag button', async function () {
  const deleteButton = await this.driver.$('button[data-test-button="delete-tag"]');
  await deleteButton.click();
});

When('I confirm delete tag', async function () {
  const confirmModal = await this.driver.$('[data-test-modal="confirm-delete-tag"]');
  await confirmModal.waitForExist({ timeout: 2000 });

  const confirmButton = await confirmModal.$('button[data-test-button="confirm"]');
  await confirmButton.click();
});

/**
 * VERIFICACIÓN: EL TAG NO ESTÁ EN LA LISTA
 */
Then('I should not see the tag {string} in the tag list', async function (tagName) {
  await this.driver.pause(2000);

  const tagHeaders = await this.driver.$$('h3.gh-tag-list-name');

  for (const tag of tagHeaders) {
    const text = await tag.getText();
    if (text.trim() === tagName) {
      throw new Error(`Tag "${tagName}" should have been deleted but is still present.`);
    }
  }
});