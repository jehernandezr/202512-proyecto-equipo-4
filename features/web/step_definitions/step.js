const {
    Given,
    When,
    Then
} = require('@cucumber/cucumber');

Given('I login as author', async function () {
    const email = await this.driver.$('#identification');
    await email.setValue(this.properties.USERNAME);

    const password = await this.driver.$('#password');
    await password.setValue(this.properties.PASSWORD);

    const login = await this.driver.$('.login.gh-btn');
    await login.click();
});

When('I enter email {kraken-string}', async function (email) {
    const element = await this.driver.$('#identification');
    await element.setValue(email);
});

When('I enter password {kraken-string}', async function (password) {
    const element = await this.driver.$('#password');
    await element.setValue(password);
});

When('I click on sign in button', async function () {
    const element = await this.driver.$('.login.gh-btn');
    await element.click();
});

When('I click on new post button', async function () {
    const element = await this.driver.$('[title="New post"]');
    await element.click();
});

When('I enter post title {kraken-string}', async function (title) {
    const element = await this.driver.$('.gh-editor-title');
    await element.setValue(title);
});

When('I enter post body {kraken-string}', async function (bodyText) {
    const editor = await this.driver.$('[data-lexical-editor="true"]');
    await editor.click();
    await editor.keys(bodyText);
});

When('I click on publish button', async function () {
    const button = await this.driver.$('[data-test-button="publish-flow"]');
    await button.click();
});

When('I click on continue to review', async function () {
    const button = await this.driver.$('[data-test-button="continue"]');
    await button.click();
});

When('I confirm publish post', async function () {
    const button = await this.driver.$('[data-test-button="confirm-publish"]');
    await button.click();
});

When('I close publish panel', async function () {
    const button = await this.driver.$('[data-test-button="close-publish-flow"]');
    await button.click();
});

When('I click on posts menu', async function () {
    const postsLink = await this.driver.$('[data-test-nav="posts"]');
    await postsLink.click();
});

When('I click on edit button of the first post', async function () {
    const editButton = await this.driver.$('.gh-post-list-button .gh-post-list-cta.edit');
    await editButton.click();
});

When('I edit post title {string}', async function (title) {
    const element = await this.driver.$('.gh-editor-title');
    await element.setValue(title);
});

When('I edit post body {string}', async function (bodyText) {
    const editor = await this.driver.$('[data-lexical-editor="true"]');
    await editor.click();
    await editor.keys(bodyText);
});

When('I go back', async function () {
    await this.driver.back();
});

When('I click on analytics button of the first post', async function () {
    const analyticsButton = await this.driver.$('.gh-post-list-cta.stats');
    await analyticsButton.click();
});

When('I click on actions button', async function () {
    const button = await this.driver.$('[data-test-button="analytics-actions"]');
    await button.click();
});

When('I click on edit post option from actions button', async function () {
    const option = await this.driver.$('.edit-post');
    await option.click();
});

When('I click on leave button', async function () {
    const leaveButton = await this.driver.$('[data-test-leave-button]');
    await leaveButton.click();
});

When('I click on update button', async function () {
    const updateButton = await this.driver.$('[data-test-button="publish-save"]');
    await updateButton.click();
});

When('I go to posts page', async function () {
    await this.driver.url('http://localhost:2368/ghost/#/posts');
});

When('I click on delete post option from actions button', async function () {
    const deleteButton = await this.driver.$('[data-test-button="delete-post"]');
    await deleteButton.click();
});

When('I click on delete button', async function () {
    const deleteButton = await this.driver.$('[data-test-button="delete-post-confirm"]');
    await deleteButton.click();
});

Then('I should see post with title {kraken-string}', async function (title) {
    const postTitleElement = await this.driver.$(`h3.gh-content-entry-title`);
    const text = await postTitleElement.getText();
    if (!text.includes(title)) {
        throw new Error(`Expected to find post title "${title}" but found "${text}"`);
    }
});
