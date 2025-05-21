class PostPage {
    constructor(driver) {
        this.driver = driver;
    }

    async clickNewPostButton() {
        const element = await this.driver.$('[title="New post"]');
        await element.click();
        await this.driver.pause(500);
    }

    async enterTitle(title) {
        const element = await this.driver.$('.gh-editor-title');
        await element.setValue(title);
        await this.driver.pause(500);
    }

    async enterBody(bodyText) {
        const bodyEditor = await this.driver.$('[data-lexical-editor="true"]');
        await bodyEditor.click();
        await bodyEditor.keys(bodyText);
        await this.driver.pause(500);
    }

    async clickBackToPosts() {
        const backToPosts = await this.driver.$('[data-test-link="posts"]');
        await backToPosts.click();
        await this.driver.pause(500);
    }

    async clickPublishButton() {
        const button = await this.driver.$('[data-test-button="publish-flow"]');
        await button.click();
        await this.driver.pause(500);
    }

    async clickContinueToReview() {
        const button = await this.driver.$('[data-test-button="continue"]');
        await button.click();
        await this.driver.pause(500);
    }

    async confirmPublish() {
        const button = await this.driver.$('[data-test-button="confirm-publish"]');
        await button.click();
        await this.driver.pause(500);
    }

    async closePublishPanel() {
        const button = await this.driver.$('[data-test-button="close-publish-flow"]');
        await button.click();
        await this.driver.pause(500);

    }

    async clickLeaveButton() {
        const leaveButton = await this.driver.$("[data-test-leave-button]");
        await leaveButton.click();
        await this.driver.pause(500);
    }

    async clickUpdateButton() {
        const updateButton = await this.driver.$('[data-test-button="publish-save"]');
        await updateButton.click();
        await this.driver.pause(500);
    }

    async goToPostsPage(apiUrl) {
        await this.driver.url(`${apiUrl}/ghost/#/posts`);
        await this.driver.pause(500);
    }

    async clickDeletePostOption() {
        const deleteButton = await this.driver.$('[data-test-button="delete-post"]');
        await deleteButton.click();
        await this.driver.pause(500);
    }

    async clickDeleteButton() {
        const deleteButton = await this.driver.$('[data-test-button="delete-post-confirm"]');
        await deleteButton.click();
        await this.driver.pause(500);
    }

    async clickDeleteOptionButton() {
        const deleteOptionButton = await this.driver.$('[data-test-button="delete"]');
        await deleteOptionButton.click();
        await this.driver.pause(500);
    }

    async clickDeleteToConfirm() {
        const confirmDeleteButton = await this.driver.$('[data-test-button="confirm"]');
        await confirmDeleteButton.click();
        await this.driver.pause(500);
    }

    async assertPublishedPostExists(title) {
        const posts = await this.driver.$$('.gh-posts-list-item-group');
        for (const post of posts) {
            const titleEl = await post.$('.gh-content-entry-title');
            const statusEl = await post.$('.published');
            if (await titleEl.isExisting() && await statusEl.isExisting()) {
                const titleText = await titleEl.getText();
                const statusText = await statusEl.getText();
                if (titleText.trim() === title && statusText.trim().toLowerCase() === 'published') {
                    return;
                }
            }
        }
        throw new Error(`No published post found with title "${title}"`);
    }

    async ClickOnPublishedPostByTitle(title) {
        const posts = await this.driver.$$('.gh-posts-list-item-group');
        for (const post of posts) {
            const titleEl = await post.$('.gh-content-entry-title');
            const statusEl = await post.$('.published');
            if (await titleEl.isExisting() && await statusEl.isExisting()) {
                const titleText = await titleEl.getText();
                const statusText = await statusEl.getText();
                if (titleText.trim() === title && statusText.trim().toLowerCase() === 'published') {
                    await titleEl.click();
                    await this.driver.pause(500);
                    return;
                }
            }
        }
        throw new Error(`No published post found with title "${title}"`);
    }

    async rightClickOnDraftPostByTitle(title) {
        const posts = await this.driver.$$('.gh-posts-list-item-group');
        for (const post of posts) {
            const titleEl = await post.$('.gh-content-entry-title');
            const statusEl = await post.$('.draft');
            if (await titleEl.isExisting() && await statusEl.isExisting()) {
                const titleText = await titleEl.getText();
                const statusText = await statusEl.getText();
                if (titleText.trim() === title && statusText.trim().toLowerCase() === 'draft') {
                    await titleEl.click({button: 'right'});
                    return;
                }
            }
        }
        throw new Error(`No draft post found with title "${title}"`);
    }

    async assertPublishedPostNotExists(title) {
        const posts = await this.driver.$$('.gh-posts-list-item-group');
        for (const post of posts) {
            const titleEl = await post.$('.gh-content-entry-title');
            const statusEl = await post.$('.published');
            if (await titleEl.isExisting() && await statusEl.isExisting()) {
                const titleText = await titleEl.getText();
                const statusText = await statusEl.getText();
                if (titleText.trim() === title && statusText.trim().toLowerCase() === 'published') {
                    throw new Error(`Found a published post with title "${title}", but it should not exist.`);
                }
            }
        }
    }

    async assertDraftPostExists(title) {
        const titleElement = await this.driver.$('.gh-posts-list-item .gh-content-entry-title');
        const titleText = await titleElement.getText();
        if (!titleText.includes(title)) {
            throw new Error(`Expected title "${title}", but found "${titleText}"`);
        }
        const statusElement = await this.driver.$('.gh-posts-list-item .gh-content-entry-status .draft');
        const statusText = await statusElement.getText();
        if (!statusText.includes('Draft')) {
            throw new Error(`Expected post status to be "Draft", but found "${statusText}"`);
        }
    }

    async assertDraftPostNotExists(title) {
        const posts = await this.driver.$$('.gh-posts-list-item-group');
        for (const post of posts) {
            const titleEl = await post.$('.gh-content-entry-title');
            const statusEl = await post.$('.draft');
            await titleEl.waitForDisplayed({timeout: 1000});
            if (await titleEl.isExisting() && await statusEl.isExisting()) {
                const titleText = await titleEl.getText();
                const statusText = await statusEl.getText();
                if (titleText.trim() === title && statusText.trim().toLowerCase() === 'draft') {
                    throw new Error(`Found a draft post with title "${title}", but it should not exist.`);
                }
            }
        }
    }

    async assertPublishButtonNotExists() {
        const button = await this.driver.$('[data-test-button="publish-flow"]');

        const exists = await button.isExisting();
        const visible = exists ? await button.isDisplayed() : false;

        if (exists && visible) {
            throw new Error('Publish button found.');
        }
    }

    async clickPostsMenu() {
        const postsLink = await this.driver.$('[data-test-nav="posts"]');
        await postsLink.click();
        await this.driver.pause(500);
    }

    async clickEditFirstPost() {
        const editButton = await this.driver.$(".gh-post-list-button .gh-post-list-cta.edit");
        await editButton.click();
        await this.driver.pause(500);
    }

    async editTitle(title) {
        const element = await this.driver.$(".gh-editor-title");
        await element.clearValue();
        await element.addValue(title);
        await this.driver.pause(500);
    }

    async editBody(bodyText) {
        const editor = await this.driver.$('[data-lexical-editor="true"]');
        await editor.click();
        await editor.keys(bodyText);
        await this.driver.pause(500);
    }

    async clickAnalyticsButton() {
        const analyticsButton = await this.driver.$(".gh-post-list-cta.stats");
        await analyticsButton.click();
        await this.driver.pause(500);
    }

    async clickActionsButton() {
        const button = await this.driver.$('[data-test-button="analytics-actions"]');
        await button.click();
        await this.driver.pause(500);
    }

    async clickEditPostOption() {
        const option = await this.driver.$(".edit-post");
        await option.click();
        await this.driver.pause(500);
    }

    async openPostSettingsSidebar() {
        const settingsButton = await this.driver.$('[data-test-psm-trigger]');
        await settingsButton.click();
        await this.driver.pause(500);
    }

    async clickOnDeleteButton() {
        const deleteBtn = await this.driver.$('[data-test-button="delete-post"]');
        await deleteBtn.scrollIntoView();
        await this.driver.pause(200);
        await deleteBtn.click();
        await this.driver.pause(500);
    }

    async clickOnDeleteToConfirm() {
        const confirmBtn = await this.driver.$('[data-test-button="delete-post-confirm"]');
        await confirmBtn.scrollIntoView();
        await confirmBtn.click();
        await this.driver.pause(500);
    }
}

module.exports = PostPage;
