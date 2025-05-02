import { TagPage } from '../e2e/pageObject/Tag';

const tagPage = new TagPage();

describe('Tags', () => {

  const tagName = 'Tag Cypress';
  const tagDesc = 'Descripción de tag creado con Cypress';

  beforeEach(() => {
    cy.visit('http://localhost:2368/ghost/#/signin');
    cy.get('#identification').type('equipo-4@email.com');
    cy.get('#password').type('Uniandes123.');
    cy.get('button.login').click();
    cy.wait(1000);
  });

  it('E001 - Crear un nuevo tag desde la vista de administración.', () => {
    // GIVEN: I navigate to the Ghost admin page and click on the tags menu
    tagPage.goToTags();
    // AND: I click on the new tag button
    tagPage.clickNewTag();
    // AND: I fill in the tag form with the name, color, slug, and description
    tagPage.fillTagForm(tagName, tagDesc);
    // AND: I click on the save button
    tagPage.save();
    // THEN: I should see the tag "Tag Cypress" in the list of tags
    tagPage.verifyTagExists(tagName);
  });
});

