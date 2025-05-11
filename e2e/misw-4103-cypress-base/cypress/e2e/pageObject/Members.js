export class MembersPage {
  constructor(apiUrl) {
    this.apiUrl = apiUrl;
  }

  goToMemberPage() {
    cy.get('.gh-nav-list>li>a[href="#/members/"]').click();
    cy.wait(1000);
  }

  clickCreateNewMemberButton() {
    cy.wait(100);
    cy.get('header>section a[href="#/members/new/"]').click();
    cy.wait(100);
  }

  enterMemberName(name) {
    cy.scrollTo("center", { ensureScrollable: false });

    cy.get('.gh-cp-member-email-name input[name="name"]')
      .scrollIntoView({
        block: "start",
        offset: { top: -300, left: 0 },
        ensureScrollable: false,
      })
      .should("be.visible")
      .clear({ force: true });

    cy.get('.gh-cp-member-email-name input[name="name"]')
      .scrollIntoView({
        block: "start",
        offset: { top: -300, left: 0 },
        ensureScrollable: false,
      })
      .should("be.visible")
      .type(name, { force: true });

    cy.wait(100);
  }

  enterMemberEmail(email) {
    cy.scrollTo("center", { ensureScrollable: false });

    cy.get('.gh-cp-member-email-name input[name="email"]')
      .scrollIntoView({
        block: "start",
        offset: { top: -300, left: 0 },
        ensureScrollable: false,
      })
      .should("be.visible")
      .clear({ force: true });

    cy.get('.gh-cp-member-email-name input[name="email"]')
      .scrollIntoView({
        block: "start",
        offset: { top: -300, left: 0 },
        ensureScrollable: false,
      })
      .should("be.visible")
      .type(email, { force: true });

    cy.wait(100);
  }

  saveMember() {
    cy.get('section[class="view-actions"]>button[type="button"').click();
    cy.wait(1000);
  }

  createFullMember(name, email) {
    this.goToMemberPage();
    this.clickCreateNewMemberButton();
    this.enterMemberName(name);
    cy.wait(500);
    this.enterMemberEmail(email);
    cy.wait(500);
    this.saveMember();
    cy.wait(500);
    this.goToMemberPage();
  }

  assertMemberCreatedAfterSave() {
    cy.get("section.gh-member-details .gh-member-details-attribution>p").should(
      "contain",
      "Created"
    );
    cy.wait(1000);
  }

  getMembersList() {
    return cy
      .get('section div[data-test-table="members"]>table>tbody')
      .should("be.visible")
      .find("tr");
  }

  getMemberFromList(name, email) {
    return this.getMembersList().filter((_, row) => {
      const exitsByEmail =
        Cypress.$(row)
          .find('a[data-test-table-data="details"] p')
          .text()
          .trim() === email;

      const existsByName =
        Cypress.$(row)
          .find('a[data-test-table-data="details"] h3')
          .text()
          .trim() === name;

      if (name && email) return existsByName && exitsByEmail;
      if (name) return existsByName;
      if (email) return exitsByEmail;
    });
  }

  selectMemberActions() {
    cy.get('button[data-test-button="member-actions"]').click();
  }

  deleteMember() {
    cy.get('button[data-test-button="delete-member"]').click();
    cy.wait(500);

    cy.get('button[data-test-button="confirm"]').click();
    cy.wait(1000);
  }

  assertMemberOnList(name, email) {
    const listMemembers = this.getMembersList();
    listMemembers.should("have.length.greaterThan", 0);

    const selectedMember = this.getMemberFromList(name, email);

    selectedMember.should("have.length", 1);
  }

  assertMemberRepeated(error) {
    cy.get('aside>article[class~="gh-alert-red"]>.gh-alert-content').should(
      "contain",
      error
    );
  }
}
