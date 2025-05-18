import { takeStepScreenshot } from "../../support/screenshot";
import "cypress-file-upload";

export class Page {
  constructor(apiUrl) {
    this.apiUrl = apiUrl;
  }
  navigateToUrl(resource) {
    const url = `${this.apiUrl}/${resource}`;
    cy.visit(url);
    cy.wait(1000);
  }

  createNewPage() {
    cy.get("a.gh-btn.gh-btn-primary").click();
    cy.wait(1000);
  }

  writePageTitle(title) {
    cy.get("[data-test-editor-title-input]").type(title);
    cy.get("[data-test-editor-title-input]").blur();
    cy.wait(1000);
  }

  clearPageTitle() {
    cy.get("[data-test-editor-title-input]").clear();

    cy.get("[data-test-editor-title-input]").blur();
    cy.wait(1000);
  }

  validateTitleAndStatus(title, status) {
    cy.wait(3000);
    cy.contains("h3", title) // Verifica que el título está presente
      .parents("a") // Subir al <a> contenedor
      .find(".gh-content-entry-status") // Verifica que el estado esté presente
      .contains(`${status}`) // Verifica que contiene "Draft"
      .should("exist"); // Verifica que el estado existe
  }

  publish() {
    cy.contains("button", "Publish").click();
    cy.wait(1000);
  }

  publishContinue() {
    cy.get('button[data-test-button="continue"]').click();
    cy.wait(1000);
  }

  confirmPublish() {
    cy.get('button[data-test-button="confirm-publish"]').click();
    cy.wait(1000);
  }

  closePublishFlow() {
    cy.get('button[data-test-button="close-publish-flow"]').click();
    cy.wait(1000);
  }

  schedule() {
    cy.contains("button", "Publish").click();
    cy.wait(1000);

    cy.get('button[data-test-setting-title=""]').click();
    cy.wait(1000);
  }

  confirmSchedule() {
    cy.contains("label", "Schedule for later").click();
    cy.wait(1000);

    cy.get('button[data-test-button="continue"]').click();
    cy.wait(1000);

    cy.get('button[data-test-button="confirm-publish"]').click();
    cy.wait(1000);
  }

  closeScheduleFlow() {
    cy.get("button.gh-btn.gh-btn-primary.dismiss").click();
    cy.wait(1000);
  }

  unpublishByTitle(title) {
    cy.contains(title).click();
    cy.wait(1000);

    cy.contains("button", "Unpublish").click();
    cy.wait(1000);

    cy.contains("button", "Unpublish and revert to private draft").click();
    cy.wait(1000);
  }

  unscheduleByTitle(title) {
    cy.contains(title).click();
    cy.wait(1000);

    cy.contains("button", "Unschedule").click();
    cy.wait(1000);

    cy.contains("button", "Unschedule and revert to draft").click();
    cy.wait(1000);
  }

  getTitleAlertError() {
    cy.get(".gh-alert-content").should(
      "contain.text",
      "Validation failed: Title cannot be longer than 255 characters."
    );
    cy.wait(1000);
  }

  openFileDialog(img) {
    // Click en el botón "Add feature image"
    cy.get(".gh-editor-feature-image-add-button").click();

    cy.wait(2000);
    // Cargar la imagen en el input de tipo file
    cy.get('input[type="file"]').attachFile(img);
    cy.wait(1000);
  }

  openIntegratedimages() {
    cy.get(".gh-editor-feature-image-unsplash").click();

    cy.wait(1000);
  }

  findImage(imageName) {
    cy.get(`img[src*="${imageName}"]`).should("be.visible");

    cy.wait(1000);
  }

  findUploadimageError() {
    cy.get('[data-test-error="feature-image"]').should(
      "contain.text",
      "Please select a valid image."
    );
    cy.wait(1000);
  }

  writeBodyText(text) {
    cy.get('div[data-secondary-instance="false"]')
      .find('div.kg-prose[contenteditable="true"]')
      .click()
      .type(text);
    cy.wait(1000);
  }

  findBodyText(text) {
    cy.contains("p", text).should("exist");

    cy.wait(1000);
  }

  clickSideMenu() {
    cy.get("[data-test-psm-trigger]", { scrollBehavior: false }).click();
    cy.wait(1000);
  }

  writeCustomSlug(slug)  {
    cy.get('input#url').clear().type(slug, { force: true });
    cy.get("input#url").blur();
    cy.wait(1000);
  }

  validatePublishedPageExists(title) {
    cy.contains("h1", title).should("exist");
    cy.wait(1000);
  }

  checkIfResourceAlertExists() {
    cy.get('article.gh-alert.gh-alert-red')
    .contains('Resource not found')
    .should('exist');
    cy.wait(1000);
  }
}
