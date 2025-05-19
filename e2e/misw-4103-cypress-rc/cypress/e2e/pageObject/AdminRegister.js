import { faker } from "@faker-js/faker";

const randomPickArrayElem = (array) => {
  const randomIndex = Math.floor(Math.random() * array.length);
  return array[randomIndex];
};
export class AdminRegisterPage {
  constructor(apiUrl) {
    this.apiUrl = apiUrl;
  }

  dataPoolOnline(escenarioType) {
    const PoolFrontierCases = [
      {
        ADMIN_NAME: randomPickArrayElem([
          faker.word.sample(1),
          faker.word.sample(190),
        ]),
        USERNAME: faker.internet
          .email()
          .concat(
            ".",
            faker.internet.domainSuffix(),
            faker.internet.domainSuffix()
          ),
        PASSWORD: randomPickArrayElem([
          faker.internet.password(10),
          faker.internet.password(Math.floor(Math.random() * 1000)),
        ]),
        REGISTER_PAGE_SITE_NAME: randomPickArrayElem([
          faker.word.sample(1),
          faker.word.sample(150),
        ]),
      },
    ];

    if (escenarioType === "Frontier") return PoolFrontierCases[0];
  }

  dataPoolApriori(escenarioType) {
    const PoolValidInfo = [
      {
        ADMIN_NAME: "Cypressenit Element 1 Misw",
        USERNAME: "equipo-4@email.com.co",
        PASSWORD: "Uniandes123.",
        REGISTER_PAGE_SITE_NAME: "Ghosting MISW Site Null0",
      },
      {
        ADMIN_NAME: "Cypressenit Element 2 Misw",
        USERNAME: "equipo-4@email.com.br",
        PASSWORD: "Uniandes123.A",
        REGISTER_PAGE_SITE_NAME: "Ghosting MISW Site A2",
      },
      {
        ADMIN_NAME: "Cypressenit  Element 3 Misw",
        USERNAME: "equipo-4@email.com.de",
        PASSWORD: "Uniandes123.B",
        REGISTER_PAGE_SITE_NAME: "Ghosting MISW Site B3",
      },
      {
        ADMIN_NAME: "Cypressenit Element 4 Misw",
        USERNAME: "equipo-4@email.com.xyz",
        PASSWORD: "Uniandes123.C",
        REGISTER_PAGE_SITE_NAME: "Ghosting MISW Site C4",
      },
      {
        ADMIN_NAME: "Cypressenit Element 5 Misw",
        USERNAME: "equipo-4@email.com.es",
        PASSWORD: "Uniandes123.D",
        REGISTER_PAGE_SITE_NAME: "Ghosting MISW Site D5",
      },
    ];
    const PoolInfoSomeEmpty = [
      {
        ADMIN_NAME: " ",
        USERNAME: "equipo-4@email.com.co",
        PASSWORD: "Uniandes123.",
        REGISTER_PAGE_SITE_NAME: "Ghosting MISW Site Null0",
      },
      {
        ADMIN_NAME: "Cypressenit Element 2 Misw",
        USERNAME: " ",
        PASSWORD: "Uniandes123.A",
        REGISTER_PAGE_SITE_NAME: "Ghosting MISW Site A2",
      },
      {
        ADMIN_NAME: "Cypressenit  Element 3 Misw",
        USERNAME: "equipo-4@email.com.co",
        PASSWORD: " ",
        REGISTER_PAGE_SITE_NAME: "Ghosting MISW Site B3",
      },
      {
        ADMIN_NAME: "Cypressenit  Element 3 Misw",
        USERNAME: "equipo-4@email.com.co",
        PASSWORD: "Uniandes123.A",
        REGISTER_PAGE_SITE_NAME: "",
      },
    ];
    const EmptyFileds = [
      {
        ADMIN_NAME: "",
        USERNAME: "",
        PASSWORD: "",
        REGISTER_PAGE_SITE_NAME: "",
      },
    ];
    if (escenarioType === "ValidInfo")
      return randomPickArrayElem(PoolValidInfo);
    if (escenarioType === "SomeEmpty")
      return randomPickArrayElem(PoolInfoSomeEmpty);
    if (escenarioType === "AllEmpty") return randomPickArrayElem(EmptyFileds);
  }
  pseudoRandomDataType(escenarioType, fieldName) {
    const map = {
      Invalid: {
        ADMIN_NAME: faker.lorem.word(0),
        USERNAME: randomPickArrayElem([
          randomPickArrayElem("!@#$%^&*()_+[]{}|;:<>?,./".split("")),
          faker.string.numeric(1).repeat(10),
          faker.internet.emoji(),
        ]),
        PASSWORD: randomPickArrayElem([
          randomPickArrayElem("!@#$%^&*()_+[]{}|;:<>?,./".split("")),
          faker.lorem.word({ strategy: "shortest" }),
          faker.string.numeric(1).repeat(10),
          faker.internet.emoji(),
          faker.string.alpha({ min: 1, max: 9 }),
          faker.string.numeric({ min: 1, max: 9 }),
          faker.string.alphanumeric({ min: 1, max: 9 }),
        ]),
        REGISTER_PAGE_SITE_NAME: randomPickArrayElem([
          faker.lorem.word({ min: 151, max: 200 }),
          faker.number.romanNumeral({ min: 151, max: 200 }),
          faker.number
            .binary({ min: 10000, max: 20000 })
            .concat(faker.number.binary({ min: 10000, max: 20000 }))
            .concat(faker.number.binary({ min: 10000, max: 20000 })),
        ]),
      },
      NotExisting: {
        ADMIN_NAME: faker.lorem.word(0),
        USERNAME: faker.internet.email(),
        PASSWORD: faker.internet.password(11),
        REGISTER_PAGE_SITE_NAME: faker.lorem.word(1),
      },
    };
    return map[escenarioType][fieldName];
  }

  goToAdminPage() {
    cy.visit(`${this.apiUrl}/ghost`);
    cy.wait(1000);
  }

  setupAdminAccount(fullName, blogName, email, password) {
    this.goToAdminPage();
    cy.wait(1000);
    this.enterBlogName(blogName);
    cy.wait(500);
    this.enterFullName(fullName);
    cy.wait(500);
    this.enterEmail(email);
    cy.wait(500);
    this.enterPassword(password);
    cy.wait(500);
    // Wait for the create account button to be clickable

    this.clickCreateAccount();
    cy.wait(500);
    this.clickSkipOnboarding();
    cy.wait(500);
    this.hideNewsNotification();
    cy.wait(500);
  }

  clickCreateAccount() {
    cy.get("form button[type='submit']").click();
    cy.wait(1000);
  }

  assertInvalidSetupForm() {
    cy.get(".main-error").should("be.visible");
    cy.get(".main-error").should(
      "contain",
      "Please fill out every field correctly to set up your site"
    );
  }
  assertInvalidEmail() {
    cy.get("input[name='email']").parent().siblings("p").should("exist");
    cy.get("input[name='email']")
      .parent()
      .siblings("p")
      .should("contain", "Invalid Email");
  }

  clickSkipOnboarding() {
    cy.wait(1000);
    cy.get("#ob-skip").click();
  }

  enterFullName(fullName) {
    if (!fullName || (typeof fullName === "string" && !fullName.length))
      cy.get('input[name="name"]').clear();
    else cy.get('input[name="name"]').type(fullName);
    cy.wait(500);
  }
  enterBlogName(blogName) {
    if (!blogName || (typeof blogName === "string" && !blogName.length))
      cy.get('input[name="blog-title"]').clear();
    else cy.get('input[name="blog-title"]').type(blogName);
    cy.wait(500);
  }
  enterEmail(email) {
    if (!email || (typeof email === "string" && !email.length))
      cy.get('input[name="email"]').clear();
    else cy.get('input[name="email"]').type(email);
    cy.wait(500);
  }
  enterPassword(password) {
    if (!password || (typeof password === "string" && !password.length))
      cy.get('input[name="password"]').clear();
    else cy.get('input[name="password"]').type(password);
    cy.wait(500);
  }
  obtaintWelcomeMessage() {
    return cy.get(".gh-onboarding-header>p");
  }

  hideNewsNotification() {
    cy.wait(200);
    cy.get(".gh-nav-bottom").then(($nav) => {
      const btn = $nav.find(".gh-sidebar-banner>button");
      if (btn.length > 0) {
        cy.wrap(btn).click();
      } else {
        cy.log("No news notification to hide");
      }
    });
  }

  logout() {
    cy.wait(500);

    this.hideNewsNotification();

    cy.get(".gh-nav-bottom .gh-user-avatar").click();
    cy.wait(500);
    cy.get(".user-menu-signout").click();

    cy.wait(500);
  }

  sigin(email, password) {
    if (typeof email === "string" && !email.length)
      cy.get("#identification").clear();
    else cy.get("#identification").type(email);

    if (!password.length) cy.get("#password").clear();
    else cy.get("#password").type(password);

    cy.get(".login.gh-btn").click();

    cy.wait(500);
  }

  cleanSignIn() {
    cy.get("#identification").clear();
    cy.get("#password").clear();
  }

  assertIsLoggedIn() {
    cy.wait(1000);
    cy.get("a[data-test-nav='dashboard']").should("exist");
  }

  assertInvalidLogin(error) {
    cy.wait(1000);
    cy.get("p.main-error").should("contain", error);
  }
}
