export class TagPage {
    goToTags() {
      cy.get('[data-test-nav="tags"]').click();
    }
  
    clickNewTag() {
      cy.get('a.gh-btn-primary[href="#/tags/new/"]').click();
    }
  
    fillTagForm(name, description) {
      cy.get('#tag-name').type(name);
      cy.get('[data-test-input="tag-description"]').type(description);
    }
  
    save() {
      cy.get('[data-test-button="save"]').click();
    }
  
    verifyTagExists(name) {
      cy.get('[data-test-link="tags-back"]').click();
      cy.contains('h3.gh-tag-list-name', name).should('exist');
    }
}
  