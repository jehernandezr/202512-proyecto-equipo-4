const { Given, When, Then } = require("@cucumber/cucumber");
const AdminRegisterPage = require("../../../pageObject/AdminRegister");
let expect;
import("chai").then((chai) => {
  expect = chai.expect;
});

Given(
  "I navigate to page Admin panel and is the first time i open the page",
  async function () {
    await new AdminRegisterPage(this.driver, this.apiUrl).goToAdminPage();
  }
);

When("I click on create account", async function () {
  await new AdminRegisterPage(this.driver, this.apiUrl).clickCreateAccount();
});

When("I enter my name {kraken-string}", async function (fullName) {
  await new AdminRegisterPage(this.driver, this.apiUrl).enterFullName(fullName);
});

When(
  "I enter a site name for my site {kraken-string}",
  async function (blogName) {
    await new AdminRegisterPage(this.driver, this.apiUrl).enterBlogName(
      blogName
    );
  }
);

When("I enter email {kraken-string}", async function (email) {
  await new AdminRegisterPage(this.driver, this.apiUrl).enterEmail(email);
});

When("I enter a password {kraken-string}", async function (password) {
  await new AdminRegisterPage(this.driver, this.apiUrl).enterPassword(password);
});

Then(
  "I should see the Welcome message with the site name {kraken-string}",
  async function (siteName) {
    await this.driver.pause(1000);
    const text = await new AdminRegisterPage(
      this.driver,
      this.apiUrl
    ).obtaintWelcomeMessage();

    expect(text).to.equal(`Welcome! It’s time to set up ${siteName}.`);
  }
);

Then("I should be able to logout", async function () {
  await new AdminRegisterPage(this.driver, this.apiUrl).logout();
  const isLoggedOut = await this.driver.$("form#login");
  await isLoggedOut.waitForDisplayed({
    timeout: 30000,
  });
  expect(isLoggedOut).to.exist;
});

Then(
  "I should be able to login same credentials {kraken-string} {kraken-string}",
  async function (username, password) {
    await new AdminRegisterPage(this.driver, this.apiUrl).sigin(
      username,
      password
    );

    const isLoggedIn = await this.driver.$("a[data-test-nav='dashboard']");
    expect(isLoggedIn).to.exist;
  }
);
