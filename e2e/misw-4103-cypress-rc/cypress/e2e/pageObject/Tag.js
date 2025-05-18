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
      cy.get("#tag-name")
        .clear()
        .type(name, { parseSpecialCharSequences: false });
    }
    if (description) {
      cy.get('[data-test-input="tag-description"]')
        .clear()
        .type(description, { parseSpecialCharSequences: false });
    }
    if (color) {
      cy.get('[data-test-input="accentColor"]')
        .clear()
        .type(color, { parseSpecialCharSequences: false });
    }
    if (slug) {
      cy.get('[data-test-input="tag-slug"]')
        .clear()
        .type(slug, { parseSpecialCharSequences: false });
    }
  }

  save() {
    cy.get('[data-test-button="save"]').click();
  }

  verifyTagExistsInList(name) {
    cy.contains("h3.gh-tag-list-name", name).should("exist");
  }

  verifyTagExists(name) {
    cy.get('[data-test-link="tags-back"]').click();
    cy.wait(1000);
    this.verifyTagExistsInList(name);
  }

  verifyTagNotExists(name) {
    cy.wait(1500);
    cy.contains("h3.gh-tag-list-name", name).should("not.exist");
  }

  openTagByName(name) {
    cy.contains("h3.gh-tag-list-name", name).click();
    cy.wait(1000);
  }

  deleteTag() {
    cy.get('button[data-test-button="delete-tag"]').click();
    cy.get('[data-test-modal="confirm-delete-tag"]').should("exist");
    cy.get(
      '[data-test-modal="confirm-delete-tag"] button[data-test-button="confirm"]'
    ).click();
    cy.wait(1000);
  }

  goToInternalTags() {
    cy.get('[data-test-tags-nav="internal"]').click();
  }

  verifyInvalidColorError() {
    cy.get('[data-test-error="accentColor"]')
      .should("exist")
      .and("contain.text", "The colour should be in valid hex format");
  }

  verifySlugSanitized(tagName, originalSlug) {
    this.openTagByName(tagName);
    cy.get('[data-test-input="tag-slug"]')
      .invoke("val")
      .should((actualSlug) => {
        expect(actualSlug).to.not.eq(originalSlug);
      });
  }

  verifyDescriptionTooLongError() {
    cy.get("p.response")
      .should("exist")
      .and("contain.text", "Description cannot be longer than 500 characters.");
  }

  verifyDescriptionEquals(expectedText) {
    cy.get('[data-test-input="tag-description"]')
      .invoke("val")
      .should("eq", expectedText);
  }

  verifyDuplicatedSlug(slugBase) {
    const expectedSlug1 = slugBase;
    const expectedSlug2 = `${slugBase}-2`;

    cy.get("a[data-test-tag-slug] span[title]").then(($spans) => {
      const titles = [...$spans].map((el) => el.getAttribute("title"));
      expect(titles).to.include(expectedSlug1);
      expect(titles).to.include(expectedSlug2);
    });
  }

  // Data generation methods
  generateInvalidSlug = () => {
    const symbols = "!@#$%^&*()_+[]{}|;:<>?,./";
    const randChar = () => symbols[Math.floor(Math.random() * symbols.length)];
    return `${randChar()}tag${randChar()}slug${randChar()}`;
  };
  generateSpecialCharactersInvalidColor = () => {
    const symbols = "!@#$%^&*()_+=<>?";
    let result = "";
    for (let i = 0; i < 6; i++) {
      result += symbols[Math.floor(Math.random() * symbols.length)];
    }
    return result;
  };
  generateOneChar = () => {
    const symbols = "abcdefghijklmnopqrstuvwxyz";
    return symbols[Math.floor(Math.random() * symbols.length)];
  };
  generateRandomEmoji = () => {
    const emojiList = ["🎯", "🚀", "🔥", "💡", "🐍", "✨"];
    const randomEmoji = emojiList[Math.floor(Math.random() * emojiList.length)];
    return randomEmoji;
  };
  generateRgbColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r},${g},${b})`;
  }
  generateNumericColorString() {
    const num = Math.floor(Math.random() * 1000000);
    return num.toString().padStart(6, "0");
  }

  prioriScenarios = {
    "E001.1": {
      id: "E001.1",
      name: "Tag Cypress E001.1",
      slug: "tag-cypress-e001-1",
      description: "Descripción del tag E001.1",
      color: "ff6600",
    },
    "E001.5": {
      id: "E001.5",
      name: "Tag Cypress E001.5",
      slug: "tag-cypress-e001-5",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      color: "ff6600",
    },
    "E002.1": {
      id: "E002.1",
      originalName: "Tag Cypress E002.1",
      originalSlug: "tag-cypress-e002-1",
      originalDescription: "Descripción inicial del tag E002.1",
      originalColor: "ff6600",
      updatedName: "Tag Cypress E002.1 Editado",
      updatedDescription: "Descripción actualizada del tag E002.1",
      updatedColor: "336699",
    },
    "E004.5": {
      name: "#Interno E004.5",
      slug: "interno-e004-5",
      description: "Tag interno con slug duplicado",
      color: "ff6600",
    },
    "E005.1": {
      name: "Tag Cypress E005.1",
      description: "Tag con color inválido",
      color: "ZZZZZZ",
    },
  };
}
