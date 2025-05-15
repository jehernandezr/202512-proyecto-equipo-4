const {
    Given,
    When,
    Then} = require("@cucumber/cucumber");
let expect;
import("chai").then((chai) => {
    expect = chai.expect;
});
const {takeScreenshot} = require("../support/screenshot");
const PostPage = require("../../../pageObject/Posts");
const AdminRegisterPage = require("../../../pageObject/AdminRegister");

Given("I create and publish a post with title {kraken-string} and body {kraken-string}",
    async function (title, bodyText) {
        const postPage = new PostPage(this.driver);
        await postPage.clickNewPostButton();
        await postPage.enterTitle(title);
        await postPage.enterBody(bodyText);
        await postPage.clickPublishButton();
        await postPage.clickContinueToReview();
        await postPage.confirmPublish();
        await postPage.closePublishPanel();
    }
);

Given(
    "I create a draft post with title {kraken-string} and body {kraken-string}",
    async function (title, bodyText) {
        const postPage = new PostPage(this.driver);
        await postPage.clickNewPostButton();
        await postPage.enterTitle(title);
        await postPage.enterBody(bodyText);
        await postPage.clickBackToPosts();
    }
);

When("I click on new post button", async function () {
    await new PostPage(this.driver).clickNewPostButton();
});

When("I enter post title {kraken-string}", async function (text) {
    await new PostPage(this.driver).enterTitle(text);
});

When("I enter post body {kraken-string}", async function (bodyText) {
    await new PostPage(this.driver).enterBody(bodyText);
});

When("I click on publish button", async function () {
    await new PostPage(this.driver).clickPublishButton();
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
});

When("I click on edit button of the first post", async function () {
    await new PostPage(this.driver).clickEditFirstPost();
});

When("I edit post title {kraken-string}", async function (title) {
    await new PostPage(this.driver).editTitle(title);
});

When("I edit post body {kraken-string}", async function (bodyText) {
    await new PostPage(this.driver).editBody(bodyText);
});

When("I click on analytics button of the first post", async function () {
    await new PostPage(this.driver).clickAnalyticsButton();
});

When("I click on actions button", async function () {
    await new PostPage(this.driver).clickActionsButton();
});

When("I click on edit post option from actions button", async function () {
    await new PostPage(this.driver).clickEditPostOption();
});

When("I click on leave button", async function () {
    await new PostPage(this.driver).clickLeaveButton();
});

When("I click on update button", async function () {
    await new PostPage(this.driver).clickUpdateButton();
});

When("I go to posts page", async function () {
    await new PostPage(this.driver).goToPostsPage(this.apiUrl);
});

When("I click on back to posts", async function () {
    await new PostPage(this.driver).clickBackToPosts();
});

When("I click on delete post option from actions button", async function () {
    await new PostPage(this.driver).clickDeletePostOption();
});

When("I click on delete button", async function () {
    await new PostPage(this.driver).clickDeleteButton();
});

When("I click on the published post with title {kraken-string}",
    async function (title) {
        await new PostPage(this.driver).ClickOnPublishedPostByTitle(title);
    }
);

When("I open the post settings sidebar", async function () {
    await new PostPage(this.driver).openPostSettingsSidebar();
});

When("I click on delete post button", async function () {
    const page = new PostPage(this.driver);
    await page.clickOnDeleteButton();
});

When("I click on delete post to confirm", async function () {
    await new PostPage(this.driver).clickOnDeleteToConfirm();
});

When("I right click on the draft post with title {kraken-string}",
    async function (title) {
        await new PostPage(this.driver).rightClickOnDraftPostByTitle(title);
    }
);

When("I click on delete option button", async function () {
    await new PostPage(this.driver).clickDeleteOptionButton();
});

When("I click on delete to confirm", async function () {
    await new PostPage(this.driver).clickDeleteToConfirm();
});

Then(
    "I should see that the post title is {kraken-string} and status is Published",
    async function (title) {
        await new PostPage(this.driver).assertPublishedPostExists(title);
    }
);

Then("I should not see the published post with title {kraken-string}",
    async function (title) {
        await new PostPage(this.driver).assertPublishedPostNotExists(title);
    }
);

Then("I should see that the post title is {kraken-string} and status is Draft",
    async function (title) {
        await new PostPage(this.driver).assertDraftPostExists(title);
    }
);

Then("I should not see the draft post with title {kraken-string}",
    async function (title) {
        await new PostPage(this.driver).assertDraftPostNotExists(title);
    }
);

Then("I should not see the publish button",
    async function () {
        await new PostPage(this.driver).assertPublishButtonNotExists();
    }
);
