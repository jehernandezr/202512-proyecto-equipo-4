class TagPage {
    constructor(driver) {
      this.driver = driver;
    }
  
    async goToTagsMenu() {
      const element = await this.driver.$('a[href="#/tags/"]');
      await element.click();
    }
  
    async clickNewTagButton() {
      const button = await this.driver.$('header .view-actions a.gh-btn-primary');
      await button.click();
    }
  
    async enterName(name) {
      const input = await this.driver.$('#tag-name');
      await input.setValue(name);
    }
    
    async enterColor(color) {
      const input = await this.driver.$('input[name="accent-color"]:not([type="color"])');
      await input.setValue(color);
    }
    
    async enterSlug(slug) {
      const input = await this.driver.$('#tag-slug');
      await input.setValue(slug);
    }
    
    async enterDescription(desc) {
      const textarea = await this.driver.$('#tag-description');
      await textarea.setValue(desc);
    }    
  
    async save() {
      const button = await this.driver.$('section.view-actions button.gh-btn-primary');
      await button.click();
    }
  
    async clickTagByName(name) {
      const tagLinks = await this.driver.$$('h3.gh-tag-list-name');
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
      const deleteBtn = await this.driver.$('button.gh-btn.gh-btn-red.gh-btn-icon');
      await deleteBtn.click();
    }    
  
    async confirmDelete() {
      const modal = await this.driver.$('section.modal-content');
      await modal.waitForDisplayed({ timeout: 2000 });
      const confirmBtns = await modal.$$('button.gh-btn.gh-btn-red.gh-btn-icon');
      const confirmBtn = confirmBtns[confirmBtns.length - 1];
      await confirmBtn.click();
    }
  
    async assertTagExists(name) {
      await this.driver.pause(1000);
      const backLink = await this.driver.$('a[href="#/tags/"]');
      const exists = await backLink.isExisting();
      if (exists) {
        await backLink.click();
        await this.driver.pause(1000);
      }
    
      const tags = await this.driver.$$('h3.gh-tag-list-name');
      for (const tag of tags) {
        const text = await tag.getText();
        if (text.trim() === name) return;
      }
    
      throw new Error(`Expected to find tag "${name}", but it was not found.`);
    }
    

    async assertInternalTagExists(name) {
      await this.driver.pause(1000);
      const tags = await this.driver.$$('h3.gh-tag-list-name');
      for (const tag of tags) {
        const text = await tag.getText();
        if (text.trim() === name) return;
      }
      throw new Error(`Expected to find tag "${name}", but it was not found.`);
    }
  
    async assertTagNotExists(name) {
      const tags = await this.driver.$$('h3.gh-tag-list-name');
      for (const tag of tags) {
        const text = await tag.getText();
        if (text.trim() === name) {
          throw new Error(`Tag "${name}" should have been deleted but is still present.`);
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
      const expected = 'The colour should be in valid hex format';
      if (text.trim() !== expected) {
        throw new Error(`Expected "${expected}" but got "${text.trim()}"`);
      }
    }      
    
}
  
module.exports = TagPage;
  