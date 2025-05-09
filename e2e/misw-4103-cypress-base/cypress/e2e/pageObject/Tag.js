export class TagPage {
  goToTags() {
    cy.get('a[href="#/tags/"]').first().click();
  }

  clickNewTag() {
    cy.get('a.gh-btn-primary[href="#/tags/new/"]').first().click();
  }

  fillTagForm(name, description, color, slug) {
    if (name) {
      cy.get('#tag-name').clear({ force: true }).type(name, { force: true });
      cy.wait(300);
    }
    if (description) {
      cy.get('#tag-description').clear({ force: true }).type(description, { force: true });
      cy.wait(400);
    }
    if (color) {
      cy.get('input[name="accent-color"]:not([type="color"])').clear({ force: true }).type(color, { force: true });
      cy.wait(500);
    }
    if (slug) {
      cy.get('#tag-slug').clear({ force: true }).type(slug, { force: true });
      cy.wait(600);
    }
  }

  save() {
    cy.get('section.view-actions button.gh-btn-primary').first().click();
  }

  verifyTagExistsInList(name) {
    cy.contains('h3.gh-tag-list-name', name).should('exist');
  }

  verifyTagExists(name) {
    cy.get('a[href="#/tags/"]').first().click();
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
  cy.contains('button', 'Delete tag')
    .scrollIntoView()
    .click({ force: true });

  cy.get('section.modal-content')
    .contains('button', 'Delete')
    .scrollIntoView()
    .click({ force: true });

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
