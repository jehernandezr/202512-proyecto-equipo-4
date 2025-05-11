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
    const input = await this.driver.$("[data-test-editor-title-input]");
    await input.setValue(title);
    await input.keys(["Tab"]);
    await this.driver.pause(500);
  }

  async goBackButton(bodyText) {
    const backButton = await this.driver.$('[data-test-link="pages"]');
    await backButton.waitForDisplayed({ timeout: 5000 });
    return await backButton.click();
  }

  async clickPublishButton() {
    const publishButton = await this.driver.$(
      '[data-test-button="publish-flow"]'
    );
    await publishButton.waitForDisplayed({ timeout: 5000 });
    return await publishButton.click();
  }

  async clickContinueToReview() {
    const continueButton = await this.driver.$('[data-test-button="continue"]');
    await continueButton.waitForDisplayed({ timeout: 5000 });
    return await continueButton.click();
  }

  async confirmPublish() {
    const confirmPublishButton = await this.driver.$(
      '[data-test-button="confirm-publish"]'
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
    const scheduleLabel = await this.driver.$("label=Schedule for later");
    await scheduleLabel.waitForDisplayed({ timeout: 5000 });
    return await scheduleLabel.click();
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
    const items = await this.driver.$$(".gh-posts-list-item"); 

    for (const item of items) {
      const titleElement = await item.$(".gh-content-entry-title");
      const statusElement = await item.$(".gh-content-entry-status");

      if (titleElement && statusElement) {
        const titleText = (await titleElement.getText()).trim();
        const statusText = (await statusElement.getText()).trim();

        if (titleText === title && statusText === status) {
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
