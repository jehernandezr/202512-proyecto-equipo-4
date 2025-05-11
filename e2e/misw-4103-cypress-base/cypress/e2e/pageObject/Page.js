export class Page {

    constructor(apiUrl) {
        this.apiUrl = apiUrl;
    }
    navigateToUrl(resource) {
        const url = `${this.apiUrl}/${resource}`;
        cy.visit(url)
        cy.wait(1000);
    }
    createNewPage() {
        cy.get('a.gh-btn.gh-btn-primary').click()
        cy.wait(1000)    
    }

    writePageTitle(title) {
        cy.get('textarea.gh-editor-title').type(title)
        
        cy.wait(1000)
    }

    blurTitle() {
        cy.get('textarea.gh-editor-title').blur()
        cy.wait(1000)
    }


    validateTitleAndStatus(title, status) {
        cy.wait(3000)

        cy.get('li.gh-list-row.gh-posts-list-item')
        .contains('h3.gh-content-entry-title', title)
        .should('exist') // valida que el título esté presente
        .parents('li') // sube al <li> que contiene ambos <a>
        .within(() => {
            cy.get(`span.gh-content-status-${status.toLowerCase()}`) 
            .should('contain.text', status); // valida el estado
        });

    }

    publish() {
        cy.contains('div.gh-publishmenu-trigger', 'Publish').click();
        cy.wait(1000)
    }
     
    confirmPublish() {
        cy.get('.gh-publishmenu-button').click();
        cy.wait(1000)
    }

    schedule() {
        cy.contains('div.gh-publishmenu-trigger', 'Publish').click();
        cy.wait(1000)
    }
     
    confirmSchedule() {
        cy.contains('.gh-publishmenu-radio-label', 'Schedule it for later')
        .click();
        cy.wait(1000)
        
        cy.get('.gh-publishmenu-button').click();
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

