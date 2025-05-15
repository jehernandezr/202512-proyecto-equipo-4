export class PostPage {
    constructor(apiUrl) {
        this.apiUrl = apiUrl;
    }

    clickNewPost() {
        cy.get('[data-test-nav="new-story"]').click();
    }

    enterTitlePost(title) {
        cy.get('.gh-editor-title').clear().type(title, {parseSpecialCharSequences: false});
    }

    enterBodyPost(description) {
        cy.get('[data-lexical-editor="true"]').then(($editors) => {
            cy.wrap($editors[0]).clear().type(description, {parseSpecialCharSequences: false});
        });
    }

    clickOnPublishButton() {
        cy.get('[data-test-button="publish-flow"]').first().click();
    }

    reviewNewPost() {
        cy.get('[data-test-button="continue"]').first().click();
    }

    publishNewPost() {
        cy.get('[data-test-button="confirm-publish"]').first().click();
    }

    closePublishPanel() {
        cy.get('[data-test-button="close-publish-flow"]').first().click();
    }

    goToPosts() {
        cy.visit(`${this.apiUrl}/ghost/#/posts`);
        cy.wait(1000);
    }

    rightClickOnListedPost(title, status) {
        cy.get('.gh-posts-list-item-group').each(($el) => {
            const $title = $el.find('.gh-content-entry-title').text().trim();
            const $status = $el.find('span.' + status.toLowerCase()).text().trim();

            if ($title === title && $status.toLowerCase() === status.toLowerCase()) {
                cy.wrap($el).scrollIntoView().rightclick();
                cy.wait(500);
                return false;
            }
        });
    }

    ClickOnListedPost(title, status) {
        cy.get('.gh-posts-list-item-group').each(($el) => {
            const $title = $el.find('.gh-content-entry-title').text().trim();
            const $status = $el.find('span.' + status.toLowerCase()).text().trim();

            if ($title === title && $status.toLowerCase() === status.toLowerCase()) {
                cy.wrap($el).scrollIntoView().click();
                cy.wait(500);
                return false;
            }
        });
    }

    deletePost() {
        cy.get('[data-test-button="delete"]', {timeout: 5000}).first().should('be.visible').click({force: true});
        cy.wait(500);
        cy.get('[data-test-button="confirm"]', {timeout: 5000}).first().should('be.visible').click({force: true});
    }

    verifyPostExists(title, status) {
        cy.visit(`${this.apiUrl}/ghost/#/posts`);
        cy.wait(500);
        cy.get('.gh-posts-list-item-group').each(($el) => {
            const titleText = $el.find('.gh-content-entry-title').text().trim();
            const statusText = $el.find('.gh-content-status span').text().trim().toLowerCase();
            if (titleText === title && statusText === status.toLowerCase()) {
                expect(titleText).to.eq(title);
                expect(statusText).to.eq(status.toLowerCase());
                return false;
            }
        });
    }

    verifyPostNotExists(title, status) {
        cy.get('.gh-posts-list-item-group').each(($el) => {
            const titleEl = $el.find('.gh-content-entry-title').text().trim();
            const statusEl = $el.find('span.' + status.toLowerCase()).text().trim();

            if (titleEl === title && statusEl.toLowerCase() === status.toLowerCase()) {
                throw new Error(`Found a ${status.toLowerCase()} post with title "${title}", but it should not exist.`);
            }
        });
    }

    verifyPostBodyContent(description) {
        cy.get('[data-lexical-editor="true"]').then(($editors) => {
            const actualText = $editors[0].innerText.trim();
            expect(actualText).to.eq(description);
        });
    }

    clickAnalyticsButton() {
        cy.get('.gh-post-list-cta.stats').first().click({force: true});
    }

    clickEditPostFromActions() {
        cy.get('[data-test-button="analytics-actions"]').first().click({force: true});
        cy.get('.edit-post').first().click({force: true});
    }

    clickUpdatePost() {
        cy.get('[data-test-button="publish-save"]').first().click({force: true});
    }

    openPostSettingsSidebar() {
        cy.get('[data-test-psm-trigger]')
            .should('be.visible')
            .click();
        cy.wait(500);
    }

    clickOnDeleteButton() {
        cy.get('[data-test-button="delete-post"]')
            .scrollIntoView()
            .should('be.visible')
            .click({force: true});
        cy.wait(500);
    }

    clickOnDeleteToConfirm() {
        cy.get('[data-test-button="delete-post-confirm"]')
            .scrollIntoView()
            .should('be.visible')
            .click({force: true});
    }

    getMockaroo(schemaName) {
        const apiKey = 'ce5db0d0';
        const url = `https://my.api.mockaroo.com/${schemaName}.json?key=${apiKey}`;
        return cy.request('GET', url);
    }
}
