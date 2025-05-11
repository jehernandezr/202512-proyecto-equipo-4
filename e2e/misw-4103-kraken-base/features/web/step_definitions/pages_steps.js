const { When, Then } = require('@cucumber/cucumber');


const { takeScreenshot } = require("../support/screenshot");
const PagesObject = require("../../../pageObject/Page");

When('I click new page button', async function() {
    const pageObject = new PagesObject(this.driver, this.apiUrl);
    await pageObject.clickNewPageButton();    
    await takeScreenshot(this);
});

When('I go to pages module', async function() {
    await this.driver.url(`${this.apiUrl}/ghost/#/pages`);
    await takeScreenshot(this);
});


When('I write {string} in the title field', async function(title) {
    const pageObject = new PagesObject(this.driver, this.apiUrl);
    await pageObject.enterTitle(title);
    await takeScreenshot(this);
});

When('I go back to the pages list', async function() {
    const pageObject = new PagesObject(this.driver, this.apiUrl);
    await pageObject.goBackButton();
});

When('I take a screenshot', async function() {
    await takeScreenshot(this);
});

Then('I should see the page titled {string} with {string} status', async function(title, status) {
    const pageObject = new PagesObject(this.driver, this.apiUrl);
    await pageObject.checkPageStatus(title, status);
    await takeScreenshot(this);
});

When('I click the publish button', async function() {
    const pageObject = new PagesObject(this.driver, this.apiUrl);
    await pageObject.clickPublishButton();
    await takeScreenshot(this);
});
When('I click the continue final review button', async function() {
    const pageObject = new PagesObject(this.driver, this.apiUrl);
    await pageObject.clickContinueToReview();
    await takeScreenshot(this);
});
When('I click the confirm publish button', async function() {
    const pageObject = new PagesObject(this.driver, this.apiUrl);
    await pageObject.confirmPublish();
    await takeScreenshot(this);
});
When('I click the confirm schedule button', async function() {
    const pageObject = new PagesObject(this.driver, this.apiUrl);
    await pageObject.confirmPublish();
    await takeScreenshot(this);
});

When('I click the close publish flow button', async function() {
    const pageObject = new PagesObject(this.driver, this.apiUrl);
    await pageObject.clickClosePublishFlowButton();
    await takeScreenshot(this);
});

When('I click the publish setting button', async function() {
    const pageObject = new PagesObject(this.driver, this.apiUrl);
    await pageObject.clickPublishSettingsButton();
});

When('I click the schedule for later option', async function() {
    const pageObject = new PagesObject(this.driver, this.apiUrl);
    await pageObject.clickScheduleForLaterLabel();
    await takeScreenshot(this);
});

When('I click on the page titled {string}', async function (title) {
    const pageObject = new PagesObject(this.driver, this.apiUrl);
    await pageObject.clickOnThePage(title);
    await takeScreenshot(this);
});

When('I click the Unpublish button', async function () {
    const pageObject = new PagesObject(this.driver, this.apiUrl);
    await pageObject.clickUnpublishButton();
    await takeScreenshot(this);
});

When('I click the Revert to Draft button', async function () {
    const pageObject = new PagesObject(this.driver, this.apiUrl);
    await pageObject.clickRevertToDraftButton();
    await takeScreenshot(this);
});

When('I click the Unschedule button', async function () {
    const pageObject = new PagesObject(this.driver, this.apiUrl);
    await pageObject.clickUnscheduleButton();
    await takeScreenshot(this);
});
