class MemberPage {
  constructor(driver, apiUrl) {
    this.driver = driver;
    this.apiUrl = apiUrl;
  }

  async goToMemberPage() {
    const memberPageButton = await this.driver.$('a[href="#/members/"]');
    await memberPageButton.waitForDisplayed({ timeout: 1000 });
    await memberPageButton.click();
    await this.driver.pause(1000);
  }

  async clickCreateNewMemberButton() {
    const createNewMemberButton = await this.driver.$(
      'section a[href="#/members/new/"]'
    );
    await createNewMemberButton.waitForDisplayed({ timeout: 1000 });
    await createNewMemberButton.click();
  }

  async enterMemberName(name) {
    const memberNameInput = await this.driver.$(
      '.gh-cp-member-email-name input[name="name"]'
    );
    await memberNameInput.waitForDisplayed({ timeout: 1000 });
    await memberNameInput.setValue(name);
  }

  async enterMemberEmail(email) {
    const memberEmailInput = await this.driver.$(
      '.gh-cp-member-email-name input[name="email"]'
    );
    await memberEmailInput.waitForDisplayed({ timeout: 1000 });
    await memberEmailInput.setValue(email);
  }

  async saveMember() {
    const saveButton = await this.driver.$('button[data-test-button="save"]');
    await saveButton.waitForDisplayed({ timeout: 1000 });
    await saveButton.click();
  }

  async createFullMember(name, email) {
    await this.goToMemberPage();
    await this.clickCreateNewMemberButton();
    await this.enterMemberName(name);
    await this.driver.pause(500);
    await this.enterMemberEmail(email);
    await this.driver.pause(500);
    await this.saveMember();
    await this.driver.pause(500);
    await this.goToMemberPage();
  }

  async assertMemberCreatedAfterSave() {
    const memberCreatedDate = await this.driver.$(
      "section.gh-member-details .gh-member-details-attribution>p"
    );
    await memberCreatedDate.waitForDisplayed({ timeout: 1000 });
    await this.driver.pause(1000);
    const createdDateText = await memberCreatedDate.getText();

    if (!createdDateText.includes("Created")) {
      throw new Error("Member created date not found");
    }
  }

  async assertMemberOnList(name, email) {
    const elemetTable = await this.driver.$(
      'section div[data-test-table="members"]>table>tbody'
    );

    await elemetTable.waitForDisplayed({ timeout: 1000 });

    const listMemembers = await elemetTable.$$("tr");

    if (!listMemembers.length) throw new Error("No members found in the list");

    for (const element of listMemembers) {
      const memberDetail = await element.$('a[data-test-table-data="details"]');
      const memberName = await memberDetail.$("h3").getText();
      const memberEmail = await memberDetail.$("p").getText();
      if (memberName.includes(name) && memberEmail.includes(email)) return;
    }
    throw new Error(
      `Member with name "${name}" and email "${email}" not found in the list`
    );
  }
}

module.exports = MemberPage;
