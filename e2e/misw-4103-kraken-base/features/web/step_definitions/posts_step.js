const {
    Given,
    When,
    Then
} = require("@cucumber/cucumber");
let expect;
import("chai").then((chai) => {
    expect = chai.expect;
});
const {takeScreenshot} = require("../support/screenshot");
const PostPage = require("../../../pageObject/Posts");
const AdminRegisterPage = require("../../../pageObject/AdminRegister");

/**
 * LOGIN GENÉRICO DE GHOST (USADO POR TODOS LOS ESCENARIOS Y FUNCIONALIDADES)
 * TEMPORAL MIENTRAS SE IMPLEMENTA TESTCONTAINERS PARA LA V4.5.0
 */
Given("I navigate to page2 {kraken-string}", async function (page) {
    await this.driver.url(page);
    await takeScreenshot(this);
});
Given('I login to Ghost with user2 {kraken-string} and password {kraken-string}', async function (user, password) {
    const loginForm = await this.driver.$('form#login');
    await loginForm.waitForDisplayed({timeout: 10000});

    const emailInput = await this.driver.$('input[name="identification"]');
    await emailInput.waitForDisplayed({timeout: 5000});
    await emailInput.setValue(user);

    const passwordInput = await this.driver.$('input[name="password"]');
    await passwordInput.waitForDisplayed({timeout: 5000});
    await passwordInput.setValue(password);

    const loginButton = await this.driver.$('button.login.gh-btn');
    await loginButton.waitForClickable({timeout: 5000});
    await loginButton.click();
});

Given("I create and publish a post with title {kraken-string} and body {kraken-string}",
    async function (title, bodyText) {
        const postPage = new PostPage(this.driver);
        await postPage.clickNewPostButton();
        await takeScreenshot(this);
        await postPage.enterTitle(title);
        await postPage.enterBody(bodyText);
        await takeScreenshot(this);
        await postPage.clickPublishButton();
        await takeScreenshot(this);
        await postPage.confirmPublish();
        await takeScreenshot(this);
        await postPage.goToPostsPage();
        await takeScreenshot(this);
    }
);

Given(
    "I create a draft post with title {kraken-string} and body {kraken-string}",
    async function (title, bodyText) {
        const postPage = new PostPage(this.driver);
        await postPage.clickNewPostButton();
        await takeScreenshot(this);
        await postPage.enterTitle(title);
        await postPage.enterBody(bodyText);
        await takeScreenshot(this);
        await postPage.clickBackToPosts();
        await takeScreenshot(this);
    }
);

When("I click on new post button", async function () {
    await new PostPage(this.driver).clickNewPostButton();
    await takeScreenshot(this);
});

When("I enter post title {kraken-string}", async function (title) {
    await new PostPage(this.driver).enterTitle(title);
    await takeScreenshot(this);
});

When("I enter post body {kraken-string}", async function (bodyText) {
    await new PostPage(this.driver).enterBody(bodyText);
    await takeScreenshot(this);
});

When("I click on publish button", async function () {
    await new PostPage(this.driver).clickPublishButton();
    await takeScreenshot(this);
});

When("I click on continue to review", async function () {
    await new PostPage(this.driver).clickContinueToReview();
});

When("I confirm publish post", async function () {
    await new PostPage(this.driver).confirmPublish();
});

When("I close publish panel", async function () {
    await new PostPage(this.driver).closePublishPanel();
});

When("I click on posts menu", async function () {
    await new PostPage(this.driver).clickPostsMenu();
    await takeScreenshot(this);
});

When("I click on edit button of the first post", async function () {
    await new PostPage(this.driver).clickEditFirstPost();
    await takeScreenshot(this);
});

When("I edit post title {kraken-string}", async function (title) {
    await new PostPage(this.driver).editTitle(title);
    await takeScreenshot(this);
});

When("I edit post body {kraken-string}", async function (bodyText) {
    await new PostPage(this.driver).editBody(bodyText);
    await takeScreenshot(this);
});

When("I click on analytics button of the first post", async function () {
    await new PostPage(this.driver).clickAnalyticsButton();
    await takeScreenshot(this);
});

When("I click on actions button", async function () {
    await new PostPage(this.driver).clickActionsButton();
    await takeScreenshot(this);
});

When("I click on edit post option from actions button", async function () {
    await new PostPage(this.driver).clickEditPostOption();
    await takeScreenshot(this);
});

When("I click on leave button", async function () {
    await new PostPage(this.driver).clickLeaveButton();
    await takeScreenshot(this);
});

When("I click on update button", async function () {
    await new PostPage(this.driver).clickUpdateButton();
    await takeScreenshot(this);
});

When("I go to posts page", async function () {
    await new PostPage(this.driver).goToPostsPage(this.apiUrl);
    await takeScreenshot(this);
});

When("I click on back to posts", async function () {
    await new PostPage(this.driver).clickBackToPosts();
    await takeScreenshot(this);
});

When("I click on delete post option from actions button", async function () {
    await new PostPage(this.driver).clickDeletePostOption();
    await takeScreenshot(this);
});

When("I click on delete button", async function () {
    await new PostPage(this.driver).clickDeleteButton();
    await takeScreenshot(this);
});

When(
    "I click on the published post with title {kraken-string}",
    async function (title) {
        await new PostPage(this.driver).ClickOnPublishedPostByTitle(title);
        await takeScreenshot(this);
    }
);

When("I open the post settings sidebar", async function () {
    await new PostPage(this.driver).openPostSettingsSidebar();
    await takeScreenshot(this);
});

When("I click on delete post button", async function () {
    const page = new PostPage(this.driver);
    await page.clickOnDeleteButton();
    await takeScreenshot(this);
});

When("I click on delete post to confirm", async function () {
    await new PostPage(this.driver).clickOnDeleteToConfirm();
    await takeScreenshot(this);
});

When("I right click on the draft post with title {kraken-string}",
    async function (title) {
        await new PostPage(this.driver).rightClickOnDraftPostByTitle(title);
        await takeScreenshot(this);
    }
);

When("I click on delete option button", async function () {
    await new PostPage(this.driver).clickDeleteOptionButton();
    await takeScreenshot(this);
});

When("I click on delete to confirm", async function () {
    await new PostPage(this.driver).clickDeleteToConfirm();
    await takeScreenshot(this);
});

Then(
    "I should see that the post title is {kraken-string} and status is Published",
    async function (title) {
        await new PostPage(this.driver).assertPublishedPostExists(title);
        await takeScreenshot(this);
    }
);

Then("I should not see the published post with title {kraken-string}",
    async function (title) {
        await new PostPage(this.driver).assertPublishedPostNotExists(title);
        await takeScreenshot(this);
    }
);

Then("I should see that the post title is {kraken-string} and status is Draft",
    async function (title) {
        await new PostPage(this.driver).assertDraftPostExists(title);
        await takeScreenshot(this);
    }
);

Then("I should not see the draft post with title {kraken-string}",
    async function (title) {
        await new PostPage(this.driver).assertDraftPostNotExists(title);
        await takeScreenshot(this);
    }
);
