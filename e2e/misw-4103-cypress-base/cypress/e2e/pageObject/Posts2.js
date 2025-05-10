export class PostPage {
    constructor(apiUrl) {
        this.apiUrl = apiUrl;
    }

    clickNewPost() {
        cy.get('[title="New post"]').click();
    }

    enterTitlePost(title) {
        cy.get('.gh-editor-title').clear().type(title);
    }

    enterBodyPost(description) {
        cy.get('div[data-kg="editor"][contenteditable="true"]').then(($editors) => {
            cy.wrap($editors[0]).clear().type(description);
        });
    }

    clickOnPublishButton() {
        cy.get('div.gh-publishmenu-trigger').first().click();
    }

    reviewNewPost() {
        cy.get('[data-test-button="continue"]').first().click();
    }

    publishNewPost() {
        cy.get('button.gh-publishmenu-button').first().click();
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

    clickOnListedPost(title, status) {
        cy.get('.gh-posts-list-item').each(($el) => {
            const titleEl = $el.find('.gh-content-entry-title').text().trim();
            const statusEl = $el.find('span.gh-content-status-published').text().trim();

            if (titleEl === title && statusEl.toLowerCase() === status.toLowerCase()) {
                cy.wrap($el).scrollIntoView().click();
                cy.wait(500);
                return false;
            }
        }).then(($matched) => {
            if (!$matched || $matched.length === 0) {
                throw new Error(`No ${status} post found with title "${title}"`);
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
        cy.get('h3.gh-content-entry-title').each(($el) => {
            const titleText = $el.find(title).text().trim();
            const statusText = $el.find(status).text().trim();
            if (titleText === title && statusText === status) {
                expect(titleText).to.eq(title);
                expect(statusText).to.eq(status);
                return false;
            }
        });
    }

    verifyPostNotExists(title, status) {
        cy.get('.gh-posts-list-item').each(($el) => {
            const titleEl = $el.find('.gh-content-entry-title').text().trim();
            const statusEl = $el.find('span.gh-content-status-published').text().trim();

            if (titleEl === title && statusEl.toLowerCase() === status.toLowerCase()) {
                throw new Error(`Found a ${status.toLowerCase()} post with title "${title}", but it should not exist.`);
            }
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
        cy.get('button.gh-actions-cog')
            .should('be.visible')
            .click();
        cy.wait(500);
    }

    clickOnDeleteButton() {
        cy.get('button.settings-menu-delete-button')
            .scrollIntoView()
            .should('be.visible')
            .click({force: true});
        cy.wait(500);
    }

    clickOnDeleteToConfirm() {
        cy.get('button.gh-btn-red')
            .scrollIntoView()
            .should('be.visible')
            .click({force: true});
        cy.wait(500);
    }
}
