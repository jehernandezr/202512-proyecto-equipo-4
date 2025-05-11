const assert = require("assert");

class PagesObject {
  constructor(driver, apiUrl) {
    this.driver = driver;
    this.apiUrl = apiUrl;
  }

  async clickNewPageButton() {
    const element = await this.driver.$("a.gh-btn.gh-btn-primary");
    await element.click();
    return await this.driver.pause(500);
  }

  async enterTitle(title) {
    const input = await this.driver.$("textarea.gh-editor-title");
    await input.setValue(title);
    await input.keys(["Tab"]);
    await this.driver.pause(500);
  }

  async goBackButton() {
    const backButton = await this.driver.$('a[href="#/pages/"]');
    await backButton.waitForDisplayed({ timeout: 5000 });
    return await backButton.click();
  }

  async clickPublishButton() {
    
    const publishButton = await this.driver.$('.gh-publishmenu');
    await publishButton.waitForDisplayed({ timeout: 10000 });
    
    return await publishButton.click();
  }

  async clickContinueToReview() {
    const continueButton = await this.driver.$('[data-test-button="continue"]');
    await continueButton.waitForDisplayed({ timeout: 5000 });
    return await continueButton.click();
  }

  async confirmPublish() {
    const confirmPublishButton = await this.driver.$(
      '.gh-btn-black'
    );
    await confirmPublishButton.waitForDisplayed({ timeout: 5000 });
    return await confirmPublishButton.click();
  }

  async clickClosePublishFlowButton() {
    const closeButton = await this.driver.$(
      '[data-test-button="close-publish-flow"]'
    );
    await closeButton.waitForDisplayed({ timeout: 5000 });
    return await closeButton.click();
  }

  async clickPublishSettingsButton() {
    const publishSettingButton = await this.driver.$(
      ".gh-publish-setting.last .gh-publish-setting-title"
    );
    await publishSettingButton.waitForDisplayed({ timeout: 5000 });
    return await publishSettingButton.click();
  }

  async clickScheduleForLaterLabel() {
    const scheduleOption = await this.driver.$$('.gh-publishmenu-radio')[1];
    await scheduleOption.scrollIntoView();
    await scheduleOption.click();
    await scheduleOption.keys(["Tab"]);
    
  }

  async clickOnThePage(title) {
    const titleSelector = `//h3[normalize-space()="${title}"]/ancestor::a[1]`;
    const element = await this.driver.$(titleSelector);
    await element.waitForDisplayed();
    await element.click();
  }

  async clickUnpublishButton() {
    const buttons = await this.driver.$$(
      'button[data-test-button="update-flow"]'
    );
    for (const button of buttons) {
      const text = await button.getText();
      if (text.trim() === "Unpublish") {
        await button.waitForDisplayed();
        await button.click();
        return;
      }
    }
    throw new Error("Unschedule button not found");
  }

  async clickRevertToDraftButton() {
    const button = await this.driver.$(
      'button[data-test-button="revert-to-draft"]'
    );
    await button.waitForDisplayed();
    await button.click();
  }

  async clickUnscheduleButton() {
    const buttons = await this.driver.$$(
      'button[data-test-button="update-flow"]'
    );
    for (const button of buttons) {
      const text = await button.getText();
      if (text.trim() === "Unschedule") {
        await button.waitForDisplayed();
        await button.click();
        return;
      }
    }
    throw new Error("Unschedule button not found");
  }

  async checkPageStatus(title, status) {
    const listItems = await this.driver.$$(".gh-posts-list-item");

    // Espera que haya al menos un 'li' visible antes de continuar
    if (listItems.length === 0) {
      throw new Error("No se encontraron elementos de lista");
    }

    for (const item of listItems) {
      // Espera a que el título esté disponible
      const titleElement = await item.$(".gh-content-entry-title");
      await titleElement.waitForDisplayed({ timeout: 5000 }); // Espera a que el título esté visible

      // Espera a que el estado esté disponible
      const statusLinkElement = await item.$(`.gh-post-list-status`);
        const statusElement = await statusLinkElement.$("span");
      await statusElement.waitForDisplayed({ timeout: 5000 }); // Espera a que el estado esté visible

      if (titleElement && statusElement) {
        const titleText = (await titleElement.getText()).trim();
        const statusText = (await statusElement.getText()).trim();

        if (titleText.toLowerCase() === title.toLowerCase() && statusText.toLowerCase() === status.toLowerCase()) {
          return; 
        }
      }
    }
    throw new Error(
      `Expected to see page titled "${title}" with "${status}" status, but it was not found.`
    );
  }
}

module.exports = PagesObject;
