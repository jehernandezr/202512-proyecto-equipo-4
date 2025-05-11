export class AdminRegisterPage {
  constructor(apiUrl) {
    this.apiUrl = apiUrl;
  }

  goToAdminPage() {
    cy.visit(`${this.apiUrl}/ghost`);
    cy.wait(1000);
  }

  setupAdminAccount(fullName, blogName, email, password) {
    this.goToAdminPage();
    cy.wait(1000);
    this.clickSetupMyAccount();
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
    this.skipInvite();
    this.clickSkipOnboarding();
    cy.wait(500);
  }

  clickSetupMyAccount() {
    cy.get("section>a[href='#/setup/two/']").click();
    cy.wait(1000);
  }
  skipInvite() {
    cy.get("section>button[class='gh-flow-skip']").click();
    cy.wait(1000);
  }

  clickCreateAccount() {
    cy.get("form button[type='submit']").click();
    cy.wait(1000);
  }

  clickSkipOnboarding() {
    cy.wait(1000);
    cy.get(".gh-dashboard-dismiss>button[role='button']").click();
    cy.wait(1000);
    cy.get(".gh-dashboard-dismiss>.dropdown>button").click();
    cy.wait(1000);
  }

  enterFullName(fullName) {
    cy.get('input[name="name"]').type(fullName);
    cy.wait(500);
  }
  enterBlogName(blogName) {
    cy.get('input[name="blog-title"]').type(blogName);
    cy.wait(500);
  }
  enterEmail(email) {
    cy.get('input[name="email"]').type(email);
    cy.wait(500);
  }
  enterPassword(password) {
    cy.get('input[name="password"]').type(password);
    cy.wait(500);
  }
  obtaintWelcomeMessage() {
    return cy.get(".gh-canvas-header-content>h2");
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
    cy.get('input[name="identification"]').type(email);
    cy.get('input[name="password"').type(password);

    cy.get(".login.gh-btn").click();

    cy.wait(500);
  }

  cleanSignIn() {
    cy.get('input[name="identification"]').clear();
    cy.get('input[name="password"').clear();
  }

  assertIsLoggedIn() {
    cy.wait(1000);
    cy.get(".gh-canvas-header-content>h2").should("exist");
  }

  assertInvalidLogin(error) {
    cy.wait(1000);
    cy.get("p.main-error").should("contain", error);
  }
}
