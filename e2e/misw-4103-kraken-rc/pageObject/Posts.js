class PostPage {
    constructor(driver) {
        this.driver = driver;
    }

    async createAndPublishPost(title, bodyText) {
        const newPostButton = await this.driver.$('[title="New post"]');
        await newPostButton.click();
        await this.driver.pause(1000);

        const titleInput = await this.driver.$('.gh-editor-title');
        await titleInput.setValue(title);

        const bodyEditor = await this.driver.$('[data-lexical-editor="true"]');
        await bodyEditor.click();
        await bodyEditor.keys(bodyText);
        await this.driver.pause(1000);

        const publishBtn = await this.driver.$('[data-test-button="publish-flow"]');
        await publishBtn.click();
        await this.driver.pause(1000);

        const continueBtn = await this.driver.$('[data-test-button="continue"]');
        await continueBtn.click();
        await this.driver.pause(1000);

        const confirmBtn = await this.driver.$('[data-test-button="confirm-publish"]');
        await confirmBtn.click();
        await this.driver.pause(1000);

        const closeBtn = await this.driver.$('[data-test-button="close-publish-flow"]');
        await closeBtn.click();
        await this.driver.pause(1000);
    }

    async createDraftPost(title, bodyText) {
        const newPostButton = await this.driver.$('[title="New post"]');
        await newPostButton.click();
        await this.driver.pause(1000);

        const titleInput = await this.driver.$('.gh-editor-title');
        await titleInput.setValue(title);

        const bodyEditor = await this.driver.$('[data-lexical-editor="true"]');
        await bodyEditor.click();
        await bodyEditor.keys(bodyText);
        await this.driver.pause(1000);

        const backToPosts = await this.driver.$('[data-test-link="posts"]');
        await backToPosts.click();
        await this.driver.pause(1000);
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

    async rightClickOnPublishedPostByTitle(title) {
        const posts = await this.driver.$$('.gh-posts-list-item-group');
        for (const post of posts) {
            const titleEl = await post.$('.gh-content-entry-title');
            const statusEl = await post.$('.published');
            if (await titleEl.isExisting() && await statusEl.isExisting()) {
                const titleText = await titleEl.getText();
                const statusText = await statusEl.getText();
                if (titleText.trim() === title && statusText.trim().toLowerCase() === 'published') {
                    await titleEl.click({ button: 'right' });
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
            await titleEl.waitForDisplayed({ timeout: 1000 });
            if (await titleEl.isExisting() && await statusEl.isExisting()) {
                const titleText = await titleEl.getText();
                const statusText = await statusEl.getText();
                if (titleText.trim() === title && statusText.trim().toLowerCase() === 'draft') {
                    throw new Error(`Found a draft post with title "${title}", but it should not exist.`);
                }
            }
        }
    }
}

module.exports = PostPage;
