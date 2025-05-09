import { TagPage } from '../e2e/pageObject/Tag';
import { setScenarioId, takeStepScreenshot } from '../support/screenshot';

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

  const internalTagName = '#Interno Cypress';
  const internalTagDesc = 'Este es un tag interno creado con Cypress';

  const invalidColorTagName = 'Tag con color inválido';
  const invalidColor = 'ZZZZZZ';

  beforeEach(() => {
    cy.visit('http://localhost:2368/ghost/#/signin');
    cy.get('#identification').type('equipo-4@email.com');
    cy.get('#password').type('Uniandes123.');
    cy.get('button.login').click();
    cy.wait(1000);
  });

  it('E001 - Crear un nuevo tag desde la vista de administración.', () => {
    setScenarioId('e001');
    // GIVEN: I navigate to the Ghost admin page and click on the tags menu
    tagPage.goToTags();
    takeStepScreenshot('stp1');
    // AND: I click on the new tag button
    tagPage.clickNewTag();
    takeStepScreenshot('stp2');
    // AND: I fill in the tag form with the name, color, slug, and description
    tagPage.fillTagForm(tagName, tagDesc);
    takeStepScreenshot('stp3');
    // AND: I click on the save button
    tagPage.save();
    takeStepScreenshot('stp4');
    // THEN: I should see the tag "Tag Cypress" in the list of tags
    tagPage.verifyTagExists(tagName);
    takeStepScreenshot('stp5');
  });

  it('E002 - Editar el nombre, color y descripción de un tag previamente creado.', () => {
    setScenarioId('e002');
    // GIVEN: I navigate to the Ghost admin page and click on the tags menu
    tagPage.goToTags();
    cy.wait(2000);
    takeStepScreenshot('stp1');
    // AND: I click on the new tag button
    tagPage.clickNewTag();
    cy.wait(1000);
    takeStepScreenshot('stp2');
    // AND: I enter tag name "Tag Cypress Temp" and description
    tagPage.fillTagForm(tempEditTagName, tempEditTagDesc);
    takeStepScreenshot('stp3');
    tagPage.save();
    cy.wait(3000);
    takeStepScreenshot('stp4');
    // AND: I click on the tags menu again
    tagPage.goToTags();
    cy.wait(1000);
    takeStepScreenshot('stp5');
    // AND: I click on the tag named "Tag Cypress Temp"
    tagPage.openTagByName(tempEditTagName);
    cy.wait(1000);
    takeStepScreenshot('stp6');
    // AND: I enter tag name "Tag Cypress Editado"
    // AND: I enter tag color "336699"
    // AND: I enter tag description "Descripción actualizada del tag editado"
    tagPage.fillTagForm(finalTagName, finalTagDesc, finalTagColor);
    takeStepScreenshot('stp7');
    // AND: I click on the save button
    tagPage.save();
    cy.wait(3000);
    takeStepScreenshot('stp8');
    // THEN: I should see the tag "Tag Cypress Editado" in the list of tags
    tagPage.verifyTagExists(finalTagName);
    takeStepScreenshot('stp9');
  });
  

  it('E003 - Eliminar un tag existente y verificar que desaparece del listado.', () => {
    setScenarioId('e003');
    // GIVEN: I navigate to the Ghost admin page and click on the tags menu
    tagPage.goToTags();
    cy.wait(1000);
    takeStepScreenshot('stp1');
    // AND: I click on the new tag button
    tagPage.clickNewTag();
    cy.wait(1000);
    takeStepScreenshot('stp2');
    // AND: I enter tag name "Tag Cypress que sera eliminado" and description
    tagPage.fillTagForm(tempTagName, tempTagDesc);
    takeStepScreenshot('stp3');
    // AND: I click on the save button
    tagPage.save();
    cy.wait(3000);
    takeStepScreenshot('stp4');
    // AND: I click on the tags menu again
    tagPage.goToTags();
    cy.wait(1000);
    takeStepScreenshot('stp5');
    // AND: I click on the tag named "Tag Cypress que sera eliminado"
    tagPage.openTagByName(tempTagName);
    cy.wait(1000);
    takeStepScreenshot('stp6');
    // AND: I click on the delete button and confirm the deletion
    tagPage.deleteTag();
    cy.wait(3000);
    // THEN: I should not see the tag "Tag Cypress que sera eliminado" in the list of tags
    tagPage.verifyTagNotExists(tempTagName);
    takeStepScreenshot('stp7');
  });

  it('E004 - Crear un tag interno (nombre inicia con `#`) y verificar que se guarde.', () => {
    setScenarioId('e004');
    // GIVEN: I navigate to the Ghost admin page and click on the tags menu
    tagPage.goToTags();
    cy.wait(1000);
    takeStepScreenshot('stp1');
    // AND: I click on the new tag button
    tagPage.clickNewTag();
    cy.wait(1000);
    takeStepScreenshot('stp2');
    // AND: I enter tag name "#Interno Cypress" and description
    tagPage.fillTagForm(internalTagName, internalTagDesc);
    takeStepScreenshot('stp3');
    // AND: I click on the save button
    tagPage.save();
    cy.wait(3000);
    takeStepScreenshot('stp4');
    // AND: I click on the tags menu again
    tagPage.goToTags();
    takeStepScreenshot('stp5');
    // AND: I go to the internal tags section
    tagPage.goToInternalTags();
    takeStepScreenshot('stp6');
    // THEN: I should see the tag "#Interno Cypress" in the list of tags
    tagPage.verifyTagExistsInList(internalTagName);
    takeStepScreenshot('stp7');
  });

  it('E005 - Crear un tag con color inválido (no hex) y verificar mensaje de error.', () => {
    setScenarioId('e005');
    // GIVEN: I navigate to the Ghost admin page and click on the tags menu
    tagPage.goToTags();
    cy.wait(1000);
    takeStepScreenshot('stp1');
    // AND: I click on the new tag button
    tagPage.clickNewTag();
    cy.wait(1000);
    takeStepScreenshot('stp2');
    // AND: I enter tag name "Tag con color inválido" and invalid color
    tagPage.fillTagForm(invalidColorTagName, undefined, invalidColor);
    takeStepScreenshot('stp3');
    // AND: I click on the save button
    tagPage.save();
    cy.wait(2000);
    takeStepScreenshot('stp4');
    // THEN: I should see the invalid tag color error
    tagPage.verifyInvalidColorError();
    takeStepScreenshot('stp5');
  });

  
});
