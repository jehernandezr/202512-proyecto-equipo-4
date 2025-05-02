export class PostPage {
    clickNewPost() {
        cy.get('[data-test-nav="new-story"]').click();
        cy.wait(1000);
    }

    enterTitlePost(title) {
        cy.get('.gh-editor-title').clear().type(title);
        cy.wait(1000);
    }

    enterBodyPost(description) {
        cy.get('[data-lexical-editor="true"]').then(($editors) => {
            cy.wrap($editors[0]).clear().type(description);
        });
        cy.wait(1000);
    }

    publishNewPost() {
        cy.get('[data-test-button="publish-flow"]').first().click();
        cy.wait(500);
        cy.get('[data-test-button="continue"]').first().click();
        cy.wait(500);
        cy.get('[data-test-button="confirm-publish"]').first().click();
        cy.wait(500);
        cy.get('[data-test-button="close-publish-flow"]').first().click();
        cy.wait(500);
    }

    goToPosts() {
        cy.visit('http://localhost:2368/ghost/#/posts');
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

    deletePost() {
        cy.get('[data-test-button="delete"]', { timeout: 5000 }).first().should('be.visible').click({ force: true });
        cy.wait(500);
        cy.get('[data-test-button="confirm"]', { timeout: 5000 }).first().should('be.visible').click({ force: true });
    }

    verifyPostExists(title, status) {
        cy.visit('http://localhost:2368/ghost/#/posts');
        cy.get('.gh-posts-list-item').each(($el) => {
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
        cy.get('.gh-posts-list-item-group').each(($el) => {
            const titleEl = $el.find('.gh-content-entry-title').text().trim();
            const statusEl = $el.find('span.' + status.toLowerCase()).text().trim();

            if (titleEl === title && statusEl.toLowerCase() === status.toLowerCase()) {
                throw new Error(`Found a ${status.toLowerCase()} post with title "${title}", but it should not exist.`);
            }
        });
    }

    clickAnalyticsButton() {
        cy.get('.gh-post-list-cta.stats').first().click({ force: true });
    }

    clickEditPostFromActions() {
        cy.get('[data-test-button="analytics-actions"]').first().click({ force: true });
        cy.get('.edit-post').first().click({ force: true });
    }

    clickUpdatePost() {
        cy.get('[data-test-button="publish-save"]').first().click({ force: true });
    }
}
