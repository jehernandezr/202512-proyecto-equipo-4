const { When, Then } = require('@cucumber/cucumber');

const assert = require('assert');

When('I click new page button', async function() {
    const element = await this.driver.$('a.gh-btn.gh-btn-primary');
    return await element.click();
});
When('I write {string} in the title field', async function(title) {
    const input = await this.driver.$('[data-test-editor-title-input]');
    await input.setValue(title);
    await input.keys(['Tab']);
});

When('I go back to the pages list', async function() {
    const backButton = await this.driver.$('[data-test-link="pages"]');
    await backButton.waitForDisplayed({ timeout: 5000 });
    return await backButton.click();
});

Then('I should see the page titled {string} with {string} status', async function(title, status) {
    const pageLink = await this.driver.$(`//a[.//h3[contains(text(),"${title}")] and .//span[contains(text(),"${status}")]]`);
    const isDisplayed = await pageLink.isDisplayed();
    assert.strictEqual(isDisplayed, true, `Expected to see page titled "${title}" with "${status}" status, but it was not visible.`);
});

When('I click the publish button', async function() {
    const publishButton = await this.driver.$('[data-test-button="publish-flow"]');
    await publishButton.waitForDisplayed({ timeout: 5000 });
    return await publishButton.click();
});
When('I click the continue final review button', async function() {
    const continueButton = await this.driver.$('[data-test-button="continue"]');
    await continueButton.waitForDisplayed({ timeout: 5000 });
    return await continueButton.click();
});
When('I click the confirm publish button', async function() {
    const confirmPublishButton = await this.driver.$('[data-test-button="confirm-publish"]');
    await confirmPublishButton.waitForDisplayed({ timeout: 5000 });
    return await confirmPublishButton.click();
});

When('I click the close publish flow button', async function() {
    const closeButton = await this.driver.$('[data-test-button="close-publish-flow"]');
    await closeButton.waitForDisplayed({ timeout: 5000 });
    return await closeButton.click();
});

When('I click the publish setting button', async function() {
    const publishSettingButton = await this.driver.$('.gh-publish-setting.last .gh-publish-setting-title');
    await publishSettingButton.waitForDisplayed({ timeout: 5000 });
    return await publishSettingButton.click();
});

When('I click the schedule for later label', async function() {
    const scheduleLabel = await this.driver.$('label=Schedule for later');
    await scheduleLabel.waitForDisplayed({ timeout: 5000 });
    return await scheduleLabel.click();
});

When('I click on the page titled {string}', async function (title) {
    const titleSelector = `//h3[normalize-space()="${title}"]/ancestor::a[1]`;
    const element = await this.driver.$(titleSelector);
    await element.waitForDisplayed();
    await element.click();
});

When('I click the Unpublish button', async function () {
    const buttons = await this.driver.$$('button[data-test-button="update-flow"]');
    for (const button of buttons) {
        const text = await button.getText();
        if (text.trim() === 'Unpublish') {
            await button.waitForDisplayed();
            await button.click();
            return;
        }
    }
    throw new Error('Unschedule button not found');
});

When('I click the Revert to Draft button', async function () {
    const button = await this.driver.$('button[data-test-button="revert-to-draft"]');
    await button.waitForDisplayed();
    await button.click();
});

When('I click the Unschedule button', async function () {
    const buttons = await this.driver.$$('button[data-test-button="update-flow"]');
    for (const button of buttons) {
        const text = await button.getText();
        if (text.trim() === 'Unschedule') {
            await button.waitForDisplayed();
            await button.click();
            return;
        }
    }
    throw new Error('Unschedule button not found');
});
