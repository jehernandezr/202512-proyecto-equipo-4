const {Given, When, Then} = require("@cucumber/cucumber");
let expect;
import("chai").then((chai) => {
    expect = chai.expect;
});
const {takeScreenshot} = require("../support/screenshot");
const TagPage = require("../../../pageObject/Tag");
const AdminRegisterPage = require("../../../pageObject/AdminRegister");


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
    await takeScreenshot(this);
});

/**
 * PASOS PARA CREAR UN NUEVO TAG
 */
When("I click on the new tag button", async function () {
    await new TagPage(this.driver).clickNewTagButton();
    await takeScreenshot(this);
});

When("I enter tag name {string}", async function (name) {
    await new TagPage(this.driver).enterName(name);
    await takeScreenshot(this);
});

When("I enter tag color {string}", async function (color) {
    await new TagPage(this.driver).enterColor(color);
    await takeScreenshot(this);
});

When("I enter tag slug {string}", async function (slug) {
    await new TagPage(this.driver).enterSlug(slug);
    await takeScreenshot(this);
});

When("I enter tag description {string}", async function (description) {
    await new TagPage(this.driver).enterDescription(description);
    await takeScreenshot(this);
});

When("I click save tag button", async function () {
    await new TagPage(this.driver).save();
    await takeScreenshot(this);
});

/**
 * PASO PARA MODIFICAR UN TAG EXISTENTE
 */
When("I click on the tag named {string}", async function (name) {
    await new TagPage(this.driver).clickTagByName(name);
    await takeScreenshot(this);
});

/**
 * ELIMINACIÓN DE TAG
 */
When("I click delete tag button", async function () {
    await new TagPage(this.driver).delete();
    await takeScreenshot(this);
});

When("I confirm delete tag", async function () {
    await new TagPage(this.driver).confirmDelete();
    await takeScreenshot(this);
});

/**
 * VERIFICACIÓN DE PRESENCIA/AUSENCIA DE TAG
 */
Then("I should see the tag {string} in the tag list", async function (name) {
    await new TagPage(this.driver).assertTagExists(name);
    await takeScreenshot(this);
});

Then("I should see the internal tag {string} in the tag list", async function (name) {
    await new TagPage(this.driver).assertInternalTagExists(name);
    await takeScreenshot(this);
});

Then(
    "I should not see the tag {string} in the tag list",
    async function (name) {
        await new TagPage(this.driver).assertTagNotExists(name);
        await takeScreenshot(this);
    }
);

/**
 * PASO PARA VER UN TAG INTERNO
 */
When('I go to the internal tags section', async function () {
    await new TagPage(this.driver).goToInternalTags();
    await takeScreenshot(this);
});

/**
 * PASO PARA VERIFICAR QUE EL COLOR DEL TAG ES INVÁLIDO
 */
Then('I should see the invalid tag color error', async function () {
    await new TagPage(this.driver).assertInvalidColorError();
    await takeScreenshot(this);
});