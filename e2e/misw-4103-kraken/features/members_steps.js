const { Given, When, Then } = require("@cucumber/cucumber");
const AdminRegisterPage = require("../pageObject/AdminRegister");
const { randomString } = require("./web/support/utils");
const MemberPage = require("../pageObject/Member");
let expect;
import("chai").then((chai) => {
  expect = chai.expect;
});

When("I click on the members menu", async function () {
  await new MemberPage(this.driver, this.apiUrl).goToMemberPage();
});

When("I click on the create new member button", async function () {
  await new MemberPage(this.driver, this.apiUrl).clickCreateNewMemberButton();
});

When(
  "I Write the memer name {kraken-string} and email {kraken-string}",
  async function (name, email) {
    await new MemberPage(this.driver, this.apiUrl).enterMemberName(name);
    await new MemberPage(this.driver, this.apiUrl).enterMemberEmail(email);

    await this.driver.pause(1000);
  }
);

When("I click on the save button", async function () {
  await new MemberPage(this.driver, this.apiUrl).saveMember();
});

Then("I should see the member created date", async function () {
  let error;
  await new MemberPage(this.driver, this.apiUrl)
    .assertMemberCreatedAfterSave()
    .catch((err) => {
      error = err;
    });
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
        console.log("Error: ------------- ", error);
      });

    expect(error).to.undefined;
  }
);

Given(
  "I have a member with name {kraken-string} and email {kraken-string}",
  async function (name, email) {
    await new MemberPage(this.driver, this.apiUrl).createFullMember(
      name,
      email
    );
  }
);

Then(
  "I should see the error message for the email {kraken-string}",
  async function (errorMessage) {
    const errorElement = await this.driver.$('.gh-cp-member-email-name input[name="email"]+p');
    await errorElement.waitForDisplayed({ timeout: 1000 });
    const errorText = await errorElement.getText();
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
    let error;
    await new MemberPage(this.driver, this.apiUrl)
      .assertMemberCreatedAfterSave()
      .catch((err) => {
        error = err;
      });
    expect(error).to.be.undefined;
  }
);
