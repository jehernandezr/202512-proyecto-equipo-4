class TagPage {
  constructor(driver) {
    this.driver = driver;
  }

  async goToTagsMenu() {
    const element = await this.driver.$('[data-test-nav="tags"]');
    await element.click();
  }

  async clickNewTagButton() {
    const button = await this.driver.$("header .view-actions a.gh-btn-primary");
    await button.click();
  }

  async enterName(name) {
    const input = await this.driver.$('[data-test-input="tag-name"]');
    await input.setValue(name);
  }

  async enterColor(color) {
    const input = await this.driver.$('[data-test-input="accentColor"]');
    await input.setValue(color);
  }

  async enterSlug(slug) {
    const input = await this.driver.$('[data-test-input="tag-slug"]');
    await input.setValue(slug);
  }

  async enterDescription(desc) {
    const textarea = await this.driver.$('[data-test-input="tag-description"]');
    await textarea.setValue(desc);
  }

  async save() {
    const button = await this.driver.$('[data-test-button="save"]');
    await button.click();
  }

  async clickTagByName(name) {
    const tagLinks = await this.driver.$$("h3.gh-tag-list-name");
    for (const tag of tagLinks) {
      const text = await tag.getText();
      if (text.trim() === name) {
        const parent = await tag.parentElement();
        await parent.click();
        return;
      }
    }
    throw new Error(`Tag with name "${name}" not found`);
  }

  async delete() {
    const deleteBtn = await this.driver.$(
      'button[data-test-button="delete-tag"]'
    );
    await deleteBtn.click();
  }

  async confirmDelete() {
    const modal = await this.driver.$('[data-test-modal="confirm-delete-tag"]');
    await modal.waitForExist({ timeout: 2000 });
    const confirmBtn = await modal.$('button[data-test-button="confirm"]');
    await confirmBtn.click();
  }

  async assertTagExists(name) {
    await this.driver.pause(1000);
    const backLink = await this.driver.$('[data-test-link="tags-back"]');
    const exists = await backLink.isExisting();
    if (exists) {
      await backLink.click();
      await this.driver.pause(1000);
    }

    const tags = await this.driver.$$("h3.gh-tag-list-name");
    for (const tag of tags) {
      const text = await tag.getText();
      if (text.trim() === name) return;
    }
    throw new Error(`Expected to find tag "${name}", but it was not found.`);
  }

  async assertInternalTagExists(name) {
    await this.driver.pause(1000);
    const tags = await this.driver.$$("h3.gh-tag-list-name");
    for (const tag of tags) {
      const text = await tag.getText();
      if (text.trim() === name) return;
    }
    throw new Error(`Expected to find tag "${name}", but it was not found.`);
  }

  async assertTagNotExists(name) {
    const tags = await this.driver.$$("h3.gh-tag-list-name");
    for (const tag of tags) {
      const text = await tag.getText();
      if (text.trim() === name) {
        throw new Error(
          `Tag "${name}" should have been deleted but is still present.`
        );
      }
    }
  }

  async goToInternalTags() {
    const button = await this.driver.$('[data-test-tags-nav="internal"]');
    await button.click();
    await this.driver.pause(1000);
  }

  async assertInvalidColorError() {
    const error = await this.driver.$('[data-test-error="accentColor"]');
    const text = await error.getText();
    const expected = "The colour should be in valid hex format";
    if (text.trim() !== expected) {
      throw new Error(`Expected "${expected}" but got "${text.trim()}"`);
    }
  }

  async assertNameRequiredError() {
    const errorElement = await this.driver.$("p.response");
    const text = await errorElement.getText();
    expect(text).to.include("You must specify a name for the tag.");
  }

  async getAllTagSlugs() {
    const slugElements = await this.driver.$$("[data-test-tag-slug] span");
    const slugTexts = await Promise.all(slugElements.map((el) => el.getText()));
    return slugTexts;
  }

  async tagExists(name) {
    const elements = await this.driver.$$("h3.gh-tag-list-name");
    for (const el of elements) {
      const text = await el.getText();
      if (text.trim() === name.trim()) {
        return true;
      }
    }
    return false;
  }

  async generateRandomSlugWithSymbols() {
    const symbols = "!@#$%^&*()_+=<>?[]{}|\\~`'\";:,.";
    let result = "";
    for (let i = 0; i < 10; i++) {
      result += symbols[Math.floor(Math.random() * symbols.length)];
    }
    return result;
  }

  async getSlugValue() {
    const input = await this.driver.$('[data-test-input="tag-slug"]');
    return await input.getValue();
  }

  async tagSlugExists(slug) {
    const slugs = await this.driver.$$("[data-test-tag-slug]");
    for (const s of slugs) {
      const span = await s.$("span");
      const text = await span.getText();
      if (text === slug) {
        return true;
      }
    }
    return false;
  }
}

module.exports = TagPage;
