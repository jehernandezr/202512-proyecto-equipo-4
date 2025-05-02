const { Given, When, Then } = require("@cucumber/cucumber");
const expect = require("chai").expect;
const TagPage = require('../../../pageObject/Tag');
const PostPage = require('../../../pageObject/Posts');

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

/**
 * PASOS PARA CREAR Y PUBLICAR UN POST
 */
Given('I create and publish a post with title {kraken-string} and body {kraken-string}', async function (title, bodyText) {
    await new PostPage(this.driver).createAndPublishPost(title, bodyText);
});

/**
 * PASOS PARA CREAR UN DRAFT POST
 */
Given('I create a draft post with title {kraken-string} and body {kraken-string}', async function (title, bodyText) {
    await new PostPage(this.driver).createDraftPost(title, bodyText);
});

When('I click on new post button', async function () {
    const element = await this.driver.$('[title="New post"]');
    await element.click();
});

When('I enter post title {kraken-string}', async function (title) {
    const element = await this.driver.$('.gh-editor-title');
    await element.setValue(title);
});

When('I enter post body {kraken-string}', async function (bodyText) {
    const editor = await this.driver.$('[data-lexical-editor="true"]');
    await editor.click();
    await editor.keys(bodyText);
});

When('I click on publish button', async function () {
    const button = await this.driver.$('[data-test-button="publish-flow"]');
    await button.click();
});

When('I click on continue to review', async function () {
    const button = await this.driver.$('[data-test-button="continue"]');
    await button.click();
});

When('I confirm publish post', async function () {
    const button = await this.driver.$('[data-test-button="confirm-publish"]');
    await button.click();
});

When('I close publish panel', async function () {
    const button = await this.driver.$('[data-test-button="close-publish-flow"]');
    await button.click();
});

When('I click on posts menu', async function () {
    const postsLink = await this.driver.$('[data-test-nav="posts"]');
    await postsLink.click();
});

When('I click on edit button of the first post', async function () {
    const editButton = await this.driver.$('.gh-post-list-button .gh-post-list-cta.edit');
    await editButton.click();
});


When('I edit post title {kraken-string}', async function (title) {
    const element = await this.driver.$('.gh-editor-title');
    await element.setValue(title);
});

When('I edit post body {kraken-string}', async function (bodyText) {
    const editor = await this.driver.$('[data-lexical-editor="true"]');
    await editor.click();
    await editor.keys(bodyText);
});

When('I go back', async function () {
    await this.driver.back();
});

When('I click on analytics button of the first post', async function () {
    const analyticsButton = await this.driver.$('.gh-post-list-cta.stats');
    await analyticsButton.click();
});

When('I click on actions button', async function () {
    const button = await this.driver.$('[data-test-button="analytics-actions"]');
    await button.click();
});

When('I click on edit post option from actions button', async function () {
    const option = await this.driver.$('.edit-post');
    await option.click();
});

When('I click on leave button', async function () {
    const leaveButton = await this.driver.$('[data-test-leave-button]');
    await leaveButton.click();
});

When('I click on update button', async function () {
    const updateButton = await this.driver.$('[data-test-button="publish-save"]');
    await updateButton.click();
});

When('I go to posts page', async function () {
    await this.driver.url('http://localhost:2368/ghost/#/posts');
});

When('I click on back to posts', async function () {
    const backLink = await this.driver.$('[data-test-link="posts"]');
    await backLink.click();
});

When('I click on delete post option from actions button', async function () {
    const deleteButton = await this.driver.$('[data-test-button="delete-post"]');
    await deleteButton.click();
});

When('I click on delete button', async function () {
    const deleteButton = await this.driver.$('[data-test-button="delete-post-confirm"]');
    await deleteButton.click();
});

When('I right click on the published post with title {kraken-string}', async function (title) {
    await new PostPage(this.driver).rightClickOnPublishedPostByTitle(title);
});

When('I right click on the draft post with title {kraken-string}', async function (title) {
    await new PostPage(this.driver).rightClickOnDraftPostByTitle(title)
});

When('I click on delete option button', async function () {
    const deleteOptionButton = await this.driver.$('[data-test-button="delete"]');
    await deleteOptionButton.click();
});

When('I click on delete to confirm', async function () {
    const confirmDeleteButton = await this.driver.$('[data-test-button="confirm"]');
    await confirmDeleteButton.click();
});

Then('I should see that the post title is {kraken-string} and status is Published', async function (title) {
    await new PostPage(this.driver).assertPublishedPostExists(title);
});

Then('I should not see the published post with title {kraken-string}', async function (title) {
    await new PostPage(this.driver).assertPublishedPostNotExists(title);
});

Then('I should see that the post title is {kraken-string} and status is Draft', async function (title) {
    await new PostPage(this.driver).assertDraftPostExists(title);
});

Then('I should not see the draft post with title {kraken-string}', async function (title) {
    await new PostPage(this.driver).assertDraftPostNotExists(title);
});
