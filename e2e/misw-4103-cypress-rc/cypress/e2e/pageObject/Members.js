import { faker } from "@faker-js/faker";

export class MembersPage {
  constructor(apiUrl) {
    this.apiUrl = apiUrl;
  }

  randomPickArrayElem(array) {
    const randomIndex = Math.floor(Math.random() * array.length);
    return array[randomIndex];
  }

  dataPoolOnline(escenarioType) {
    const PoolInvalidLabel = [
      {
        name: faker.person.fullName(),
        email: faker.internet.email(),
        label: faker.string.alphanumeric(
          faker.number.int({ min: 192, max: 200 })
        ),
      },
      {
        name: faker.person.fullName(),
        email: faker.internet.email(),
        label: faker.string.alphanumeric(
          faker.number.int({ min: 192, max: 200 })
        ),
      },
      {
        name: faker.person.fullName(),
        email: faker.internet.email(),
        label: faker.string.alphanumeric(
          faker.number.int({ min: 192, max: 200 })
        ),
      },
      {
        name: faker.person.fullName(),
        email: faker.internet.email(),
        label: faker.string.alphanumeric(
          faker.number.int({ min: 192, max: 200 })
        ),
      },
      {
        name: faker.person.fullName(),
        email: faker.internet.email(),
        label: faker.string.alphanumeric(
          faker.number.int({ min: 192, max: 200 })
        ),
      },
    ];
    const PoolInvalidOther = [
      {
        name: faker.word.words(100),
        email: faker.internet.email(),
        label: faker.word.adverb(30),
        note: faker.lorem.paragraph({ min: 1, max: 1 }),
        type: "InvalidName",
      },
      {
        name: faker.person.fullName(),
        email: faker.string.alpha(301).concat("@", faker.internet.domainName()),
        label: faker.word.adverb(30),
        note: faker.lorem.paragraph({ min: 1, max: 1 }),
        type: "InvalidEmail",
      },
      {
        name: faker.person.fullName(),
        email: faker.internet.email(),
        label: faker.word.adverb(30),
        note: faker.lorem.paragraph({ min: 15, max: 30 }),
        type: "InvalidNote",
      },
    ];
    if (escenarioType === "InvalidLabel") return PoolInvalidLabel;
    if (escenarioType === "InvalidNameOrEmailOrTitle") return PoolInvalidOther;
  }
  dataPollApriori(escenarioType) {
    const PoolValidInfo = [
      {
        name: "Dulcia Hullins",
        email: "dhullins0@imdb.com",
      },
      {
        name: "Salaidh Sweeten",
        email: "ssweeten1@nymag.com",
      },
      {
        name: "Cullan Aizikovitch",
        email: "caizikovitch2@dmoz.org",
      },
      {
        name: "Kylynn Yersin",
        email: "kyersin3@webmd.com",
      },
      {
        name: "Homere Rabbe",
        email: "hrabbe4@sitemeter.com",
      },
    ];
    if (escenarioType === "Valid") return PoolValidInfo;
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
    cy.get('.gh-cp-member-email-name input[name="name"]').clear();
    cy.get('.gh-cp-member-email-name input[name="name"]').type(name);
    cy.wait(100);
  }

  enterMemberEmail(email) {
    cy.get('.gh-cp-member-email-name input[name="email"]').clear();

    cy.get('.gh-cp-member-email-name input[name="email"]').type(email);
    cy.wait(100);
  }

  enterMemberLabel(label) {
    cy.get('label[for="label-input"]').siblings("div").click();
    cy.wait(100);
    cy.get('label[for="label-input"]').siblings("div").find("input").clear();
    cy.get('label[for="label-input"]')
      .siblings("div")
      .find("input")
      .type(`${label}{enter}`);

    cy.wait(100);
  }
  enterMemberNote(note) {
    cy.get("#member-note").clear();
    cy.get("#member-note").type(note);
    cy.wait(100);
  }

  saveMember() {
    cy.get('button[data-test-button="save"]').click();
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
    cy.get('.gh-cp-member-email-name input[name="email"]+p').should(
      "contain",
      error
    );
  }

  assertInvalidLabel(error) {
    cy.get('label[for="member-name"]').siblings("p").should("contain", error);
  }

  assertInvalidMemeberName(error) {
    cy.get('label[for="member-name"]').siblings("p").should("contain", error);
  }
  assertInvalidEmail(error) {
    cy.get('label[for="member-email"]').siblings("p").contains(error);
  }
  assertInvalidNote(error) {
    cy.get('label[for="member-note"]').siblings("p").should("contain", error);
  }

  ignoreCurrentSaveOrEdit() {
    cy.get("body").then(($body) => {
      const $btn = $body.find(
        'div[data-test-modal="unsaved-settings"] button[data-test-leave-button]'
      );
      if ($btn.length && $btn.is(":visible")) {
        cy.wrap($btn).click();
        cy.wait(1000);
      }
    });
  }
}
