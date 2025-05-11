export class Page {

    constructor(apiUrl) {
        this.apiUrl = apiUrl;
    }
    navigateToUrl(resource) {
        const url = `${this.apiUrl}/${resource}`;
        cy.visit(url)
        cy.wait(1000);
    }

    writePageTitle(title) {
        cy.get('a.gh-btn.gh-btn-primary').click()
        cy.wait(1000)    
        cy.get('[data-test-editor-title-input]').type(title)
        cy.get('[data-test-editor-title-input]').blur();
        cy.wait(1000)
    }

    validateTitleAndStatus(title, status) {
        cy.wait(3000)
        cy.contains('h3', title) // Verifica que el título está presente
        .parents('a') // Subir al <a> contenedor
        .find('.gh-content-entry-status') // Verifica que el estado esté presente
        .contains(`${status}`) // Verifica que contiene "Draft"
        .should('exist') // Verifica que el estado existe
    }

    publishFlow() {
        cy.contains('button', 'Publish').click();
        cy.wait(1000)
        
        cy.get('button[data-test-button="continue"]').click();
        cy.wait(1000)
        
        cy.get('button[data-test-button="confirm-publish"]').click();
        cy.wait(1000)

        cy.get('button[data-test-button="close-publish-flow"]').click();
        cy.wait(1000)
    }

    scheduleFlow() {
        cy.contains('button', 'Publish').click();
        cy.wait(1000)
        
        cy.get('button[data-test-setting-title=""]').click();
        cy.wait(1000)
        
        cy.contains('label', 'Schedule for later').click();
        cy.wait(1000)
        
        cy.get('button[data-test-button="continue"]').click();
        cy.wait(1000)
        
        cy.get('button[data-test-button="confirm-publish"]').click();
        cy.wait(1000)

        cy.get('button.gh-btn.gh-btn-primary.dismiss').click();
        cy.wait(1000)
    }

    unpublishByTitle(title) {
        cy.contains(title).click();
        cy.wait(1000)

        cy.contains('button', 'Unpublish').click();
        cy.wait(1000)

        cy.contains('button', 'Unpublish and revert to private draft').click();
        cy.wait(1000)
    }

    unscheduleByTitle(title) {
        cy.contains(title).click();
        cy.wait(1000)

        cy.contains('button', 'Unschedule').click();
        cy.wait(1000)

        cy.contains('button', 'Unschedule and revert to draft').click();
        cy.wait(1000)
    }
}

