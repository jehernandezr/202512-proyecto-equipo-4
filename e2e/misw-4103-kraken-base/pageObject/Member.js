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
    const saveButton = await this.driver.$('section[class="view-actions"]>button[type="button"');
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
      "section.gh-main-section p[class='nudge-bottom--2']"
    );
    await memberCreatedDate.waitForDisplayed({ timeout: 1000 });
    await this.driver.pause(1000);
    const createdDateText = await memberCreatedDate.getText();

    if (!createdDateText.includes("Created")) {
      throw new Error("Member created date not found");
    }
  }

  async getMembersList() {
    const elemetTable = await this.driver.$(
      'section[class="content-list"]>ol.members-list'
    );

    await elemetTable.waitForDisplayed({ timeout: 1000 });

    const listMemembers = await elemetTable.$$('li.gh-members-list-item');

    return listMemembers;
  }

  async getMemberFromList(email) {
    const existingMembers = await this.getMembersList();

    let selectedMember = null;
    for (const element of existingMembers) {
      const memberDetail = await element.$('a.gh-members-list-basic');

      const memberEmail = await memberDetail.$("p").getText();

      if (memberEmail === email) {
        selectedMember = element;
        break;
      }
    }
    return selectedMember;
  }

  async selectMemberActions() {
    const memberActionsButton = await this.driver.$(
      'button[data-test-button="member-actions"]'
    );
    await memberActionsButton.waitForDisplayed({ timeout: 1000 });
    await memberActionsButton.click();
  }

  async deleteMember() {
    const deleteButton = await this.driver.$(
      'button[data-test-button="delete-member"]'
    );
    await deleteButton.waitForDisplayed({ timeout: 1000 });
    await deleteButton.click();
    await this.driver.pause(500);

    const confirmDeleteButton = await this.driver.$(
      'button[data-test-button="confirm"]'
    );
    await confirmDeleteButton.waitForDisplayed({ timeout: 1000 });
    await confirmDeleteButton.click();
    await this.driver.pause(1000);
  }

  async assertMemberOnList(name, email) {
    const listMemembers = await this.getMembersList();

    const selectedMember = await this.getMemberFromList(email);

    if (!listMemembers.length) throw new Error("No members found in the list");

    if (!selectedMember)
      throw new Error(
        `Member with name "${name}" and email "${email}" not found in the list`
      );
  }
}

module.exports = MemberPage;
