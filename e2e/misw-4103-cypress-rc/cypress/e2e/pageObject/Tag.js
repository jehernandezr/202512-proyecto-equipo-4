export class TagPage {
  constructor(url) {
    this.url = url;
  }
  goToTags() {
    cy.get('[data-test-nav="tags"]').click();
  }

  clickNewTag() {
    cy.get('a.gh-btn-primary[href="#/tags/new/"]').click();
  }

  fillTagForm(name, description, color, slug) {
    if (name) {
      cy.get('#tag-name').clear().type(name);
    }
    if (description) {
      cy.get('[data-test-input="tag-description"]').clear().type(description);
    }
    if (color) {
      cy.get('[data-test-input="accentColor"]').clear().type(color);
    }
    if (slug) {
      cy.get('[data-test-input="tag-slug"]').clear().type(slug);
    }
  }

  save() {
    cy.get('[data-test-button="save"]').click();
  }

  verifyTagExistsInList(name) {
    cy.contains('h3.gh-tag-list-name', name).should('exist');
  }
  
  verifyTagExists(name) {
    cy.get('[data-test-link="tags-back"]').click();
    cy.wait(1000);
    this.verifyTagExistsInList(name);
  }

  verifyTagNotExists(name) {
    cy.wait(1000);
    cy.contains('h3.gh-tag-list-name', name).should('not.exist');
  }

  openTagByName(name) {
    cy.contains('h3.gh-tag-list-name', name).click();
    cy.wait(1000);
  }

  deleteTag() {
    cy.get('button[data-test-button="delete-tag"]').click();
    cy.get('[data-test-modal="confirm-delete-tag"]').should('exist');
    cy.get('[data-test-modal="confirm-delete-tag"] button[data-test-button="confirm"]').click();
    cy.wait(1000);
  }

  goToInternalTags() {
    cy.get('[data-test-tags-nav="internal"]').click();
  }

  verifyInvalidColorError() {
    cy.get('[data-test-error="accentColor"]')
      .should('exist')
      .and('contain.text', 'The colour should be in valid hex format');
  }
}
