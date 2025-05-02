import { TagPage } from '../e2e/pageObject/Tag';

const tagPage = new TagPage();

describe('Tags', () => {
  const tagName = 'Tag Cypress';
  const tagSlug = 'tag-cypress';
  const tagDesc = 'Descripción de tag creado con Cypress';
  const tagColor = 'ff6600';

  const tempEditTagName = 'Tag Cypress Temp';
  const tempEditTagDesc = 'Temporal para edición';
  const finalTagName = 'Tag Cypress Editado';
  const finalTagColor = '336699';
  const finalTagDesc = 'Descripción actualizada del tag editado';

  const tempTagName = 'Tag Cypress que sera eliminado';
  const tempTagDesc = 'Este tag será eliminado como parte de la prueba';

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
    tagPage.fillTagForm(tagName, tagDesc, tagColor, tagSlug);
    // AND: I click on the save button
    tagPage.save();
    // THEN: I should see the tag "Tag Cypress" in the list of tags
    tagPage.verifyTagExists(tagName);
  });

  it('E002 - Editar el nombre, color y descripción de un tag previamente creado.', () => {
    // GIVEN: I navigate to the Ghost admin page and click on the tags menu
    tagPage.goToTags();
    cy.wait(2000);
    // AND: I click on the new tag button
    tagPage.clickNewTag();
    cy.wait(1000);
    // AND: I enter tag name "Tag Cypress Temp" and description
    tagPage.fillTagForm(tempEditTagName, tempEditTagDesc);
    tagPage.save();
    cy.wait(3000);
    // AND: I click on the tags menu again
    tagPage.goToTags();
    cy.wait(1000);
    // AND: I click on the tag named "Tag Cypress Temp"
    tagPage.openTagByName(tempEditTagName);
    cy.wait(1000);
    // AND: I enter tag name "Tag Cypress Editado"
    // AND: I enter tag color "336699"
    // AND: I enter tag description "Descripción actualizada del tag editado"
    tagPage.fillTagForm(finalTagName, finalTagDesc, finalTagColor);
    // AND: I click on the save button
    tagPage.save();
    cy.wait(3000);
    // THEN: I should see the tag "Tag Cypress Editado" in the list of tags
    tagPage.verifyTagExists(finalTagName);
  });
  

  it('E003 - Eliminar un tag existente y verificar que desaparece del listado.', () => {
    // GIVEN: I navigate to the Ghost admin page and click on the tags menu
    tagPage.goToTags();
    cy.wait(1000);
    // AND: I click on the new tag button
    tagPage.clickNewTag();
    cy.wait(1000);
    // AND: I enter tag name "Tag Cypress que sera eliminado" and description
    tagPage.fillTagForm(tempTagName, tempTagDesc);
    // AND: I click on the save button
    tagPage.save();
    cy.wait(3000);
    // AND: I click on the tags menu again
    tagPage.goToTags();
    cy.wait(1000);
    // AND: I click on the tag named "Tag Cypress que sera eliminado"
    tagPage.openTagByName(tempTagName);
    cy.wait(1000);
    // AND: I click on the delete button and confirm the deletion
    tagPage.deleteTag();
    cy.wait(3000);
    // THEN: I should not see the tag "Tag Cypress que sera eliminado" in the list of tags
    tagPage.verifyTagNotExists(tempTagName);
  });
  
});
