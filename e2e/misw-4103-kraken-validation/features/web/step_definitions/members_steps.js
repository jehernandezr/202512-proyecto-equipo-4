const { Given, When, Then } = require("@cucumber/cucumber");
const { randomString } = require("../support/utils");
const MemberPage = require("../../../pageObject/Member");
const { takeScreenshot } = require("../support/screenshot");
let expect;
import("chai").then((chai) => {
  expect = chai.expect;
});

When("I click on the members menu", async function () {
  await new MemberPage(this.driver, this.apiUrl).goToMemberPage();
  takeScreenshot(this);
});

When("I click on the create new member button", async function () {
  await new MemberPage(this.driver, this.apiUrl).clickCreateNewMemberButton();
  takeScreenshot(this);
});

When(
  "I Write the memer name {kraken-string} and email {kraken-string}",
  async function (name, email) {
    await new MemberPage(this.driver, this.apiUrl).enterMemberName(name);
    await new MemberPage(this.driver, this.apiUrl).enterMemberEmail(email);

    await this.driver.pause(1000);
    takeScreenshot(this);
  }
);

When("I click on the save button", async function () {
  await new MemberPage(this.driver, this.apiUrl).saveMember();
  takeScreenshot(this);
});

Then("I should see the member created date", async function () {
  let error;
  await new MemberPage(this.driver, this.apiUrl)
    .assertMemberCreatedAfterSave()
    .catch((err) => {
      error = err;
    });
  takeScreenshot(this);

  expect(error).to.be.undefined;
});

Then(
  "I should see name {kraken-string} and email {kraken-string} in the members list",
  async function (name, email) {
    let error;
    await new MemberPage(this.driver, this.apiUrl).goToMemberPage();

    await new MemberPage(this.driver, this.apiUrl)
      .assertMemberOnList(name, email)
      .catch((err) => {
        error = err;
      });
    takeScreenshot(this);

    expect(error).to.be.undefined;
  }
);

Given(
  "I have a member with name {kraken-string} and email {kraken-string}",
  async function (name, email) {
    await new MemberPage(this.driver, this.apiUrl).createFullMember(
      name,
      email
    );
    takeScreenshot(this);
  }
);

Then(
  "I should see the error message for the email {kraken-string}",
  async function (errorMessage) {
    const errorElement = await this.driver.$(
      '.gh-cp-member-email-name input[name="email"]+p'
    );
    await errorElement.waitForDisplayed({ timeout: 1000 });
    const errorText = await errorElement.getText();
    takeScreenshot(this);

    expect(errorText).include(errorMessage);
  }
);

Then(
  "I should see be able to change the email and create a new member",
  async function () {
    const newEmail = `${randomString(10)}@example.com`;
    await new MemberPage(this.driver, this.apiUrl).enterMemberEmail(newEmail);
    await this.driver.pause(1000);
    await new MemberPage(this.driver, this.apiUrl).saveMember();
    await this.driver.pause(1000);
    takeScreenshot(this);
    let error;
    await new MemberPage(this.driver, this.apiUrl)
      .assertMemberCreatedAfterSave()
      .catch((err) => {
        error = err;
      });
    takeScreenshot(this);

    expect(error).to.be.undefined;
  }
);

When(
  "I want to edit the member with email {kraken-string}",
  async function (email) {
    const selectedMember = await new MemberPage(
      this.driver,
      this.apiUrl
    ).getMemberFromList(email);

    if (!selectedMember) {
      throw new Error(`Member with email ${email} not found`);
    }

    takeScreenshot(this);

    await selectedMember.click();
  }
);

When("I change the member name to {kraken-string}", async function (name) {
  await new MemberPage(this.driver, this.apiUrl).enterMemberName(name);
  await this.driver.pause(500);
  takeScreenshot(this);
});

When("I click on the settings button of the member", async function () {
  await new MemberPage(this.driver, this.apiUrl).selectMemberActions();
  takeScreenshot(this);
});

When("I delete the member", async function () {
  await new MemberPage(this.driver, this.apiUrl).deleteMember();
  await this.driver.pause(1000);
  takeScreenshot(this);
});

Then(
  "I should not see the member with name {kraken-string} and email {kraken-string} in the members list",
  async function (name, email) {
    let error;

    await new MemberPage(this.driver, this.apiUrl)
      .assertMemberOnList(name, email)
      .catch((err) => {
        error = err;
      });
    takeScreenshot(this);

    expect(error).to.not.be.undefined;
    expect(error.message).to.include(
      `Member with name "${name}" and email "${email}" not found in the list`
    );
  }
);
