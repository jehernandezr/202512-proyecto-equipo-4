export class PostPage {
    clickNewPost() {
        cy.get('[data-test-nav="new-story"]').click();
        cy.wait(1000);
    }

    enterTitlePost(title) {
        cy.get('.gh-editor-title').type(title);
        cy.wait(1000);
    }

    enterBodyPost(description) {
        cy.get('[data-lexical-editor="true"]').then(($editors) => {
            cy.wrap($editors[0]).type(description);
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

    backPosts() {
        cy.get('[data-test-link="posts"]').click();
        cy.wait(1000);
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
}
