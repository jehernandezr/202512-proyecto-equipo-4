const { Given,
    When,
    Then } = require("@cucumber/cucumber");
let expect;
import("chai").then((chai) => {
  expect = chai.expect;
});
const { takeScreenshot } = require("../support/screenshot");
const PostPage = require("../../../pageObject/Posts");
const AdminRegisterPage = require("../../../pageObject/AdminRegister");

Given(
  "I create and publish a post with title {kraken-string} and body {kraken-string}",
  async function (title, bodyText) {
    const postPage = new PostPage(this.driver, this.apiUrl);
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
    const postPage = new PostPage(this.driver, this.apiUrl);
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
  await new PostPage(this.driver, this.apiUrl).clickNewPostButton();
  await takeScreenshot(this);
});

When("I enter post title {kraken-string}", async function (title) {
  await new PostPage(this.driver, this.apiUrl).enterTitle(title);
});

When("I enter post body {kraken-string}", async function (bodyText) {
  await new PostPage(this.driver, this.apiUrl).enterBody(bodyText);
  await takeScreenshot(this);
});

When("I click on publish button", async function () {
  await new PostPage(this.driver, this.apiUrl).clickPublishButton();
  await takeScreenshot(this);
});

When("I click on continue to review", async function () {
  await new PostPage(this.driver, this.apiUrl).clickContinueToReview();
});

When("I confirm publish post", async function () {
  await new PostPage(this.driver, this.apiUrl).confirmPublish();
  await takeScreenshot(this);
});

When("I close publish panel", async function () {
  await new PostPage(this.driver, this.apiUrl).closePublishPanel();
});

When("I click on posts menu", async function () {
  await new PostPage(this.driver, this.apiUrl).clickPostsMenu();
  await takeScreenshot(this);
});

When("I click on edit button of the first post", async function () {
  await new PostPage(this.driver, this.apiUrl).clickEditFirstPost();
  await takeScreenshot(this);
});

When("I edit post title {kraken-string}", async function (title) {
  await new PostPage(this.driver, this.apiUrl).editTitle(title);
  await takeScreenshot(this);
});

When("I edit post body {kraken-string}", async function (bodyText) {
  await new PostPage(this.driver, this.apiUrl).editBody(bodyText);
  await takeScreenshot(this);
});

When("I click on analytics button of the first post", async function () {
  await new PostPage(this.driver, this.apiUrl).clickAnalyticsButton();
  await takeScreenshot(this);
});

When("I click on actions button", async function () {
  await new PostPage(this.driver, this.apiUrl).clickActionsButton();
  await takeScreenshot(this);
});

When("I click on edit post option from actions button", async function () {
  await new PostPage(this.driver, this.apiUrl).clickEditPostOption();
  await takeScreenshot(this);
});

When("I click on leave button", async function () {
  await new PostPage(this.driver, this.apiUrl).clickLeaveButton();
  await takeScreenshot(this);
});

When("I click on update button", async function () {
  await new PostPage(this.driver, this.apiUrl).clickUpdateButton();
  await takeScreenshot(this);
});

When("I go to posts page", async function () {
  await new PostPage(this.driver, this.apiUrl).goToPostsPage();
});

When("I click on back to posts", async function () {
  await new PostPage(this.driver, this.apiUrl).clickBackToPosts();
  await takeScreenshot(this);
});

When("I click on delete post option from actions button", async function () {
  await new PostPage(this.driver, this.apiUrl).clickDeletePostOption();
  await takeScreenshot(this);
});

When("I click on delete button", async function () {
  await new PostPage(this.driver, this.apiUrl).clickDeleteButton();
  await takeScreenshot(this);
});

When(
  "I click on the published post with title {kraken-string}",
  async function (title) {
    await new PostPage(this.driver, this.apiUrl).ClickOnPublishedPostByTitle(
      title
    );
    await takeScreenshot(this);
  }
);

When("I open the post settings sidebar", async function () {
  await new PostPage(this.driver, this.apiUrl).openPostSettingsSidebar();
  await takeScreenshot(this);
});

When("I click on delete post button", async function () {
  const page = new PostPage(this.driver, this.apiUrl);
  await page.clickOnDeleteButton();
  await takeScreenshot(this);
});

When("I click on delete post to confirm", async function () {
  await new PostPage(this.driver, this.apiUrl).clickOnDeleteToConfirm();
  await takeScreenshot(this);
});

When(
  "I right click on the draft post with title {kraken-string}",
  async function (title) {
    await new PostPage(this.driver, this.apiUrl).rightClickOnDraftPostByTitle(
      title
    );
    await takeScreenshot(this);
  }
);

When("I click on delete option button", async function () {
  await new PostPage(this.driver, this.apiUrl).clickDeleteOptionButton();
  await takeScreenshot(this);
});

When("I click on delete to confirm", async function () {
  await new PostPage(this.driver, this.apiUrl).clickDeleteToConfirm();
  await takeScreenshot(this);
});

Then(
  "I should see that the post title is {kraken-string} and status is Published",
  async function (title) {
    await new PostPage(this.driver, this.apiUrl).assertPublishedPostExists(
      title
    );
    await takeScreenshot(this);
  }
);

Then(
  "I should not see the published post with title {kraken-string}",
  async function (title) {
    await new PostPage(this.driver, this.apiUrl).assertPublishedPostNotExists(
      title
    );
    await takeScreenshot(this);
  }
);

Then(
  "I should see that the post title is {kraken-string} and status is Draft",
  async function (title) {
    await new PostPage(this.driver, this.apiUrl).assertDraftPostExists(title);
    await takeScreenshot(this);
  }
);

Then(
  "I should not see the draft post with title {kraken-string}",
  async function (title) {
    await new PostPage(this.driver, this.apiUrl).assertDraftPostNotExists(
      title
    );
    await takeScreenshot(this);
  }
);
