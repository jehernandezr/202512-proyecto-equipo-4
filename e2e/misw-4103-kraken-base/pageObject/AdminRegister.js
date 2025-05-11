class AdminRegisterPage {
  constructor(driver, apiUrl) {
    this.driver = driver;
    this.apiUrl = apiUrl;
  }

  async goToAdminPage() {
    await this.driver.url(`${this.apiUrl}/ghost`);
    await this.driver.pause(1000);
  }

  async clickSetupMyAccount() {
    const createAccountButton = await this.driver.$("a[href='#/setup/two/']");
    await createAccountButton.waitForDisplayed({ timeout: 1000 });
    await createAccountButton.click();
  }

  async skipInvite(){
    const skipInviteButton = await this.driver.$("section>button[class='gh-flow-skip']");
    await skipInviteButton.waitForDisplayed({ timeout: 1000 });
    await skipInviteButton.click();
  }

  async setupAdminAccount(fullName, blogName, email, password) {
    await this.goToAdminPage();
    await this.driver.pause(1000);
    await this.clickSetupMyAccount();
    await this.enterBlogName(blogName);
    await this.driver.pause(500);
    await this.enterFullName(fullName);
    await this.driver.pause(500);
    await this.enterEmail(email);
    await this.driver.pause(500);
    await this.enterPassword(password);
    await this.driver.pause(500);
    // Wait for the create account button to be clickable

    await this.clickCreateAccount();
    await this.driver.pause(1500);
    await this.skipInvite();
    await this.driver.pause(500);
    await this.clickSkipOnboarding();
    await this.driver.pause(500);
  }

  async clickCreateAccount() {
    const createAccountButton = await this.driver.$(
      "form button[type='submit']"
    );
    await createAccountButton.waitForDisplayed({ timeout: 1000 });
    await createAccountButton.click();
  }

  async clickSkipOnboarding() {
    await this.driver.pause(1000);
    const optionButtonDiss = await this.driver.$(".gh-dashboard-dismiss>button[role='button']");
    await optionButtonDiss.waitForDisplayed({ timeout: 1000 });
    await optionButtonDiss.click();

    const skipOnboardingButton = await this.driver.$('.gh-dashboard-dismiss>.dropdown>button');
    await skipOnboardingButton.waitForDisplayed({ timeout: 1000 });
    await skipOnboardingButton.click();
    await this.driver.pause(1000);


  }

  async enterFullName(fullName) {
    const fullNameInput = await this.driver.$('input[name="name"]');
    await fullNameInput.setValue(fullName);
  }
  async enterBlogName(blogName) {
    const blogNameInput = await this.driver.$('input[name="blog-title"]');
    await blogNameInput.waitForDisplayed({ timeout: 1000 });
    await blogNameInput.setValue(blogName);
  }
  async enterEmail(email) {
    const emailInput = await this.driver.$('input[name="email"]');
    await emailInput.waitForDisplayed({ timeout: 1000 });
    await emailInput.setValue(email);
  }
  async enterPassword(password) {
    const passwordInput = await this.driver.$('input[name="password"]');
    await passwordInput.waitForDisplayed({ timeout: 1000 });
    await passwordInput.setValue(password);
  }
  async obtaintWelcomeMessage() {
    const welcomeMessage = await this.driver.$(".gh-canvas-header-content>h2");
    await welcomeMessage.waitForDisplayed({ timeout: 2000 });
    const text = await welcomeMessage.getText();
    return text;
  }

  async hideNewsNotification() {
    try {
      const toastNews = await this.driver.$(
        ".gh-nav-bottom>.gh-sidebar-banner>button"
      );
      await toastNews.waitForDisplayed({ timeout: 2000 });
      await toastNews.click();
    } catch (error) {}
  }

  async logout() {
    await this.driver.pause(500);


    const profileDivElement = await this.driver.$(
      ".gh-nav-bottom .gh-user-avatar"
    );
    await profileDivElement.waitForDisplayed({ timeout: 1000 });
    await profileDivElement.click();

    const logoutButton = await this.driver.$(".user-menu-signout");
    await logoutButton.waitForDisplayed({ timeout: 1000 });
    await logoutButton.click();
    await this.driver.pause(500);
  }

  async sigin(email, password) {
    const emailInput = await this.driver.$("input[name='identification']");
    await emailInput.waitForDisplayed({ timeout: 1000 });
    await emailInput.setValue(email);

    const passwordInput = await this.driver.$("input[name='password']");
    await passwordInput.waitForDisplayed({ timeout: 1000 });
    await passwordInput.setValue(password);

    const loginButton = await this.driver.$(".login.gh-btn");
    await loginButton.click();

    await this.driver.pause(500);
  }
}

module.exports = AdminRegisterPage;
