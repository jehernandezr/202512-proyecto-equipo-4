import { takeStepScreenshot } from "../../support/screenshot";
import "cypress-file-upload";

export class Page {
  constructor(apiUrl) {
    this.apiUrl = apiUrl;
  }
  navigateToUrl(resource) {
    const url = `${this.apiUrl}/${resource}`;
    cy.visit(url);
    cy.wait(500);
  }

  createNewPage() {
    cy.get("a.gh-btn.gh-btn-primary").click();
    cy.wait(1000);
  }

  writePageTitle(title) {
    cy.get("[data-test-editor-title-input]").clear().type(title);
    cy.get("[data-test-editor-title-input]").blur();
    cy.wait(1000);
  }

  clearPageTitle() {
    cy.get("[data-test-editor-title-input]").clear();

    cy.get("[data-test-editor-title-input]").blur();
    cy.wait(1000);
  }

  validateTitleAndStatus(title, status) {
    cy.wait(1000);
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

  scheduleContinue() {
    cy.contains("label", "Schedule for later").click();
    cy.wait(1000);
  }

  configSchedule(date, time) {
    cy.get('input[placeholder="YYYY-MM-DD"]').clear().type(date);
    cy.wait(1000);

    cy.get("input[data-test-date-time-picker-time-input]").clear().type(time);
    cy.wait(1000);
  }

  confirmSchedule() {
    cy.get('button[data-test-button="continue"]').click();
    cy.wait(1000);
  }

  checkScheduleDate(date) {
    cy.get('[data-test-text="confirm-details"]').should("contain.text", date);
  }

  confirmSchedulePublish() {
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
      .clear()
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

  writeCustomSlug(slug) {
    cy.get("input#url").clear().type(slug, { force: true });
    cy.get("input#url").blur();
    cy.wait(1000);
  }

  validatePublishedPageExists(title) {
    cy.contains("h1", title).should("exist");
    cy.wait(1000);
  }

  checkIfResourceAlertExists() {
    cy.get("article.gh-alert.gh-alert-red")
      .contains("Resource not found")
      .should("exist");
    cy.wait(1000);
  }

  clickPublishedPage(title, status) {
    cy.wait(1000);
    cy.contains("h3", title) // Verifica que el título está presente
      .parents("a") // Subir al <a> contenedor
      .find(".gh-content-entry-status") // Verifica que el estado esté presente
      .contains(`${status}`) // Verifica que contiene "Draft"
      .click();
  }

  updatePage() {
    cy.get('[data-test-button="publish-save"]')
      .contains("button", "Update")
      .click();
    cy.wait(1000);
  }

  checkScheduleError() {
    cy.get("[data-test-date-time-picker-error]").should("exist");
    cy.wait(1000);
  }

  selectPageContent(type) {
    cy.get('div[data-secondary-instance="false"]')
      .find('div.kg-prose[contenteditable="true"]')
      .click();
    cy.wait(1000);

    cy.get('button[aria-label="Add a card"]').click();
    cy.wait(1000);
    if (type === "HTML") {
      cy.get('button[data-kg-card-menu-item="HTML"]').click();
      cy.wait(1000);
    }
    if (type === "MD") {
      cy.get('button[data-kg-card-menu-item="Markdown"]').click();
      cy.wait(1000);
    }
    if (type === "BTN") {
      cy.get('button[data-kg-card-menu-item="Button"]').click();
      cy.wait(1000);
    }
  }

  insertHTMLContent(content) {
    cy.get('div[contenteditable="true"][data-language="html"]')
      .click() // hace foco
      .type(content, { parseSpecialCharSequences: false })
      .blur(); // hace blur
    cy.wait(1000);
  }

  clearHTMLContent() {
    cy.get('div[contenteditable="true"][data-language="html"]')
      .click({ force: true }) // Para enfocar el editor
      .type("{selectall}{backspace}", { force: true });

    cy.wait(1000);
  }

  checkHTMLContent(title) {
    cy.get("section.gh-content.gh-canvas.is-body").within(() => {
      cy.contains("h1", title).should("exist");
    });
  }

  clickEditInnerContent(type) {
    cy.get("div.relative.border-transparent.caret-grey-800.z-10")
      .first()
      .click({ force: true });

    cy.wait(1000);
    if (type === "HTML") {
      cy.get('button[data-testid="edit-html"]').click();
      cy.wait(1000);
    }
    if (type === "MD") {
      cy.get('button[aria-label="Edit"]').click();
      cy.wait(1000);
    }
  }

  insertMDContent(content) {
    cy.get('div[data-kg-card="markdown"][data-kg-card-editing="true"]')
      .click() // hace foco
      .type(content, { parseSpecialCharSequences: false }); // hace blur
    cy.wait(500);
    cy.get(
      'textarea[autocorrect="off"][autocapitalize="off"][spellcheck="false"]'
    )
      .first()
      .blur({ force: true });

    cy.wait(500);
  }

  checkMDContent(title, enphasis) {
    cy.get("section.gh-content.gh-canvas.is-body").within(() => {
      cy.contains("h1", title).should("exist");
      cy.get("p em").should("contain.text", enphasis);
    });
  }

  insertButtonContent(text, url) {
    cy.get('input[data-testid="button-input-text"]').type(text);
    cy.wait(500);
    cy.get('input[data-testid="button-input-url"]').type(url);
    cy.wait(500);
  }

  checkButtonContent(text, url) {
    cy.get(".kg-card.kg-button-card.kg-align-center a.kg-btn.kg-btn-accent")
      .should("have.text", text)
      .should("have.attr", "href")
      .and("include", url);
    cy.wait(1000);
  }

  writeCustomPublishDate(formattedDate) {
    cy.get(
      'input[placeholder="YYYY-MM-DD"][data-test-date-time-picker-date-input]'
    )
      .clear()
      .type(formattedDate, { force: true });
    cy.get(
      'input[placeholder="YYYY-MM-DD"][data-test-date-time-picker-date-input]'
    ).blur();
    cy.wait(1000);
  }

  writeCustomPublishHour(formattedTime) {
    cy.get("input[data-test-date-time-picker-time-input]")
      .clear()
      .type(formattedTime, { force: true });
    cy.get("input[data-test-date-time-picker-time-input]").blur();
    cy.wait(1000);
  }

  validateTitleStatusAndDate(title, status, date) {
    cy.wait(1000);
    cy.contains("h3", title) // Verifica que el título está presente
      .parents("a") // Subir al <a> contenedor
      .find(".gh-content-entry-status") // Verifica que el estado esté presente
      .contains(`${status}`)
      .should("exist"); // Verifica que el estado existe

  }

  checkPublishDateError() {
    cy.get("[data-test-date-time-picker-error]").should(
      "contain",
      "Invalid date format, must be YYYY-MM-DD"
    );
  }
  checkPublishHourError() {
    cy.get("[data-test-date-time-picker-error]").should(
      "contain",
      "Must be in format"
    );
  }
}
