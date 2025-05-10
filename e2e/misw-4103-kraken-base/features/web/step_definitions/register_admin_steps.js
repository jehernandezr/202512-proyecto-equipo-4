const { Given, When, Then } = require("@cucumber/cucumber");
const AdminRegisterPage = require("../../../pageObject/AdminRegister");
const { takeScreenshot } = require("../support/screenshot");
const { randomString } = require("../support/utils");
let expect;
import("chai").then((chai) => {
  expect = chai.expect;
});

Given(
  "I navigate to page Admin panel and is the first time i open the page",
  async function () {
    await new AdminRegisterPage(this.driver, this.apiUrl).goToAdminPage();
    takeScreenshot(this);
  }
);

Given("I click on setup my account", async function () {
  await new AdminRegisterPage(this.driver, this.apiUrl).clickSetupMyAccount();
  takeScreenshot(this);
});

Given("I skip the invite", async function () {
  await new AdminRegisterPage(this.driver, this.apiUrl).skipInvite();
  takeScreenshot(this);
});

When("I click on create account", async function () {
  await new AdminRegisterPage(this.driver, this.apiUrl).clickCreateAccount();
  takeScreenshot(this);
});

When("I enter my name {kraken-string}", async function (fullName) {
  await new AdminRegisterPage(this.driver, this.apiUrl).enterFullName(fullName);
  takeScreenshot(this);
});

When(
  "I enter a site name for my site {kraken-string}",
  async function (blogName) {
    await new AdminRegisterPage(this.driver, this.apiUrl).enterBlogName(
      blogName
    );
    takeScreenshot(this);
  }
);

When("I enter email {kraken-string}", async function (email) {
  await new AdminRegisterPage(this.driver, this.apiUrl).enterEmail(email);
  takeScreenshot(this);
});

When("I enter a password {kraken-string}", async function (password) {
  await new AdminRegisterPage(this.driver, this.apiUrl).enterPassword(password);
  takeScreenshot(this);
});

Then(
  "I should see the Welcome message with the site name {kraken-string}",
  async function (siteName) {
    await this.driver.pause(1000);
    const text = await new AdminRegisterPage(
      this.driver,
      this.apiUrl
    ).obtaintWelcomeMessage();
    takeScreenshot(this);

    expect(text).to.equal(`Dashboard`);
  }
);

Then("I should be able to logout", async function () {
  await new AdminRegisterPage(this.driver, this.apiUrl).logout();
  const isLoggedOut = await this.driver.$("form#login");
  await isLoggedOut.waitForDisplayed({
    timeout: 30000,
  });
  takeScreenshot(this);

  expect(isLoggedOut).to.exist;
});

Then(
  "I should be able to login same credentials {kraken-string} {kraken-string}",
  async function (username, password) {
    await new AdminRegisterPage(this.driver, this.apiUrl).sigin(
      username,
      password
    );
    takeScreenshot(this);
    const isLoggedIn = await this.driver.$(".gh-canvas-header-content>h2");
    expect(isLoggedIn).to.exist;
  }
);

Given("I am a registered admin", async function () {
  await new AdminRegisterPage(this.driver, this.apiUrl).setupAdminAccount(
    this.propertiesEnv.ADMIN_NAME,
    this.propertiesEnv.REGISTER_PAGE_SITE_NAME,
    this.propertiesEnv.USERNAME,
    this.propertiesEnv.PASSWORD
  );

  await new AdminRegisterPage(this.driver, this.apiUrl).logout();
  await new AdminRegisterPage(this.driver, this.apiUrl).goToAdminPage();
  takeScreenshot(this);
});

When("I try to login with invalid credentials", async function () {
  await new AdminRegisterPage(this.driver, this.apiUrl).goToAdminPage();
  await new AdminRegisterPage(this.driver, this.apiUrl).sigin(
    `${randomString(10)}@yopmail.com`,
    randomString(10)
  );
  takeScreenshot(this);
});

When("I see the error message {kraken-string}", async function (errorMessage) {
  const errorMessageElement = await this.driver.$("p.main-error");
  await errorMessageElement.waitForDisplayed({ timeout: 1000 });

  takeScreenshot(this);

  const text = await errorMessageElement.getText();
  expect(text).to.have.string(errorMessage);
});

When(
  "I corrrect and enter the valid credentials {kraken-string} and {kraken-string}",
  async function (username, password) {
    await new AdminRegisterPage(this.driver, this.apiUrl).sigin(
      username,
      password
    );
    takeScreenshot(this);
  }
);

Then("I should be logged in successfully", async function () {
  const isLoggedIn = await this.driver.$(".gh-canvas-header-content>h2");
  await isLoggedIn.waitForDisplayed({ timeout: 1000 });
  takeScreenshot(this);

  expect(isLoggedIn).to.exist;
});
