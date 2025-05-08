const {Given,
    When,
    Then} = require("@cucumber/cucumber");
let expect;
import("chai").then((chai) => {
    expect = chai.expect;
});
const {takeScreenshot} = require("../support/screenshot");
const PostPage = require("../../../pageObject/Posts");
const AdminRegisterPage = require("../../../pageObject/AdminRegister");

Given(
    "I create and publish a post with title {kraken-string} and body {kraken-string}",
    async function (title, bodyText) {
        await new PostPage(this.driver).createAndPublishPost(title, bodyText);
    }
);

Given(
    "I create a draft post with title {kraken-string} and body {kraken-string}",
    async function (title, bodyText) {
        await new PostPage(this.driver).createDraftPost(title, bodyText);
    }
);

When("I click on new post button", async function () {
    const element = await this.driver.$('[title="New post"]');
    await element.click();
    await takeScreenshot(this);
});

When("I enter post title {kraken-string}", async function (title) {
    const element = await this.driver.$(".gh-editor-title");
    await element.setValue(title);
});

When("I enter post body {kraken-string}", async function (bodyText) {
    const editor = await this.driver.$('[data-lexical-editor="true"]');
    await editor.click();
    await editor.keys(bodyText);
    await takeScreenshot(this);
});

When("I click on publish button", async function () {
    const button = await this.driver.$('[data-test-button="publish-flow"]');
    await button.click();
    await takeScreenshot(this);
});

When("I click on continue to review", async function () {
    const button = await this.driver.$('[data-test-button="continue"]');
    await button.click();
    await takeScreenshot(this);
});

When("I confirm publish post", async function () {
    const button = await this.driver.$('[data-test-button="confirm-publish"]');
    await button.click();
    await takeScreenshot(this);
});

When("I close publish panel", async function () {
    const button = await this.driver.$('[data-test-button="close-publish-flow"]');
    await button.click();
    await takeScreenshot(this);
});

When("I click on posts menu", async function () {
    const postsLink = await this.driver.$('[data-test-nav="posts"]');
    await postsLink.click();
    await takeScreenshot(this);
});

When("I click on edit button of the first post", async function () {
    const editButton = await this.driver.$(
        ".gh-post-list-button .gh-post-list-cta.edit"
    );
    await editButton.click();
    await takeScreenshot(this);
});

When("I edit post title {kraken-string}", async function (title) {
    const element = await this.driver.$(".gh-editor-title");
    await element.setValue(title);
});

When("I edit post body {kraken-string}", async function (bodyText) {
    const editor = await this.driver.$('[data-lexical-editor="true"]');
    await editor.click();
    await editor.keys(bodyText);
    await takeScreenshot(this);
});

When("I go back", async function () {
    await this.driver.back();
    await takeScreenshot(this);
});

When("I click on analytics button of the first post", async function () {
    const analyticsButton = await this.driver.$(".gh-post-list-cta.stats");
    await analyticsButton.click();
    await takeScreenshot(this);
});

When("I click on actions button", async function () {
    const button = await this.driver.$('[data-test-button="analytics-actions"]');
    await button.click();
    await takeScreenshot(this);
});

When("I click on edit post option from actions button", async function () {
    const option = await this.driver.$(".edit-post");
    await option.click();
    await takeScreenshot(this);
});

When("I click on leave button", async function () {
    const leaveButton = await this.driver.$("[data-test-leave-button]");
    await leaveButton.click();
    await takeScreenshot(this);
});

When("I click on update button", async function () {
    const updateButton = await this.driver.$('[data-test-button="publish-save"]');
    await updateButton.click();
    await takeScreenshot(this);
});

When("I go to posts page", async function () {
    await this.driver.url(`${this.apiUrl}/ghost/#/posts`);
    await takeScreenshot(this);
});

When("I click on back to posts", async function () {
    const backLink = await this.driver.$('[data-test-link="posts"]');
    await backLink.click();
    await takeScreenshot(this);
});

When("I click on delete post option from actions button", async function () {
    const deleteButton = await this.driver.$('[data-test-button="delete-post"]');
    await deleteButton.click();
    await takeScreenshot(this);
});

When("I click on delete button", async function () {
    const deleteButton = await this.driver.$(
        '[data-test-button="delete-post-confirm"]'
    );
    await deleteButton.click();
});

When(
    "I right click on the published post with title {kraken-string}",
    async function (title) {
        await new PostPage(this.driver).rightClickOnPublishedPostByTitle(title);
        await takeScreenshot(this);
    }
);

When(
    "I right click on the draft post with title {kraken-string}",
    async function (title) {
        await new PostPage(this.driver).rightClickOnDraftPostByTitle(title);
        await takeScreenshot(this);
    }
);

When("I click on delete option button", async function () {
    const deleteOptionButton = await this.driver.$('[data-test-button="delete"]');
    await deleteOptionButton.click();
    await takeScreenshot(this);
});

When("I click on delete to confirm", async function () {
    const confirmDeleteButton = await this.driver.$(
        '[data-test-button="confirm"]'
    );
    await confirmDeleteButton.click();
    await takeScreenshot(this);
});

Then(
    "I should see that the post title is {kraken-string} and status is Published",
    async function (title) {
        await new PostPage(this.driver).assertPublishedPostExists(title);
        await takeScreenshot(this);
    }
);

Then(
    "I should not see the published post with title {kraken-string}",
    async function (title) {
        await new PostPage(this.driver).assertPublishedPostNotExists(title);
        await takeScreenshot(this);
    }
);

Then(
    "I should see that the post title is {kraken-string} and status is Draft",
    async function (title) {
        await new PostPage(this.driver).assertDraftPostExists(title);
        await takeScreenshot(this);
    }
);

Then(
    "I should not see the draft post with title {kraken-string}",
    async function (title) {
        await new PostPage(this.driver).assertDraftPostNotExists(title);
        await takeScreenshot(this);
    }
);
