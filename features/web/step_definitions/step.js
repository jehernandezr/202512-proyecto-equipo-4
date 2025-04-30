const { Given,
    When,
    Then } = require('@cucumber/cucumber');

When('I enter email {string}', async function (email) {
    const element = await this.driver.$('#identification');
    await element.setValue(email);
});

When('I enter password {string}', async function (password) {
    const element = await this.driver.$('#password');
    await element.setValue(password);
});

When('I click sign in button', async function () {
    const element = await this.driver.$('.login.gh-btn');
    await element.click();
});

When('I click new post button', async function () {
    const element = await this.driver.$('[title="New post"]');
    await element.click();
});

When('I enter post title {string}', async function (title) {
    const element = await this.driver.$('.gh-editor-title');
    await element.setValue(title);
});

When('I enter post body {string}', async function (bodyText) {
    const editor = await this.driver.$('[data-lexical-editor="true"]');
    await editor.click();
    await editor.keys(bodyText);
});

Then('I click publish button', async function () {
    const button = await this.driver.$('[data-test-button="publish-flow"]');
    await button.click();
});

Then('I click continue to review', async function () {
    const button = await this.driver.$('[data-test-button="continue"]');
    await button.click();
});

Then('I confirm publish post', async function () {
    const button = await this.driver.$('[data-test-button="confirm-publish"]');
    await button.click();
});

Then('I close publish panel', async function () {
    const button = await this.driver.$('[data-test-button="close-publish-flow"]');
    await button.click();
});
