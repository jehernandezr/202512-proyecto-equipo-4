import {PostPage} from './pageObject/posts';
import {AdminRegisterPage} from "./pageObject/AdminRegister";


describe('Posts', () => {
    const titleNewPost = "Title New Post [test]";
    const titleExcerptPost = "Title Excerpt Post test";
    const bodyTextPost = 'Body Text Post [test]';
    const char299 = "299AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA299";
    const char300 = "300AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA300";
    const char301 = "301AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA300";
    let adminRegisterPage;
    let postsPage;
    let propertiesEnv;

    beforeEach(function () {
        cy.task("initContainer").then((url) => {
            cy.log(`Container started with URL: ${url}`);
            Cypress.env("ghostUrl", url);
            adminRegisterPage = new AdminRegisterPage(url);
            postsPage = new PostPage(url);
        });
        cy.fixture("example.json").then((propertiesEnv) => {
            Cypress.env("propertiesEnv", propertiesEnv);
        });
    });

    afterEach(function () {
        cy.task("stopContainer");
    });

    it('E0022.3 - Ingresar un extracto de post naughty y publicarlo', () => {
        propertiesEnv = Cypress.env("propertiesEnv");
        // GIVEN: I navigate to the Ghost admin page
        // AND: I login to Ghost with user and password
        adminRegisterPage.setupAdminAccount(
            propertiesEnv.ADMIN_NAME,
            propertiesEnv.REGISTER_PAGE_SITE_NAME,
            propertiesEnv.USERNAME,
            propertiesEnv.PASSWORD
        );
        // AND: I get the Faker datappol using pseudorandom data
        postsPage.getFaker(5).then((response) => {
            const excerpts = response.body;
            cy.log("🐼 Faker Excerpts:", JSON.stringify(excerpts));
            // AND: I create and publish a post
            for (const excerptObj of excerpts) {
                const excerpt = excerptObj.lorem;
                postsPage.clickNewPost();
                postsPage.enterTitlePost(titleExcerptPost);
                postsPage.enterBodyPost(bodyTextPost);
                // AND: I click to the sidebar button
                postsPage.openPostSettingsSidebar()
                // WHEN: I enter excerpt field
                postsPage.enterExcerptText(excerpt);
                postsPage.closePostSettingsSidebar()
                // AND: I click on publish button
                // AND: I click on continue to review
                // AND: I confirm publish post
                // AND: I close publish panel
                postsPage.clickOnPublishButton();
                postsPage.reviewNewPost();
                postsPage.publishNewPost();
                postsPage.closePublishPanel();
                postsPage.goToPosts();
                // THEN: I should see the published post
                postsPage.verifyPostExists(titleExcerptPost, 'Published');
                // AND: I should see the excerpt text as well
                postsPage.ClickOnListedPost(titleExcerptPost, 'Published');
                postsPage.openPostSettingsSidebar()
                postsPage.verifyExcerptText(excerpt);
                postsPage.goToPosts();
            }
        });
    });

    it('E006.1 - Crear un post con titulos naughty y publicarlo', () => {
        propertiesEnv = Cypress.env("propertiesEnv");
        // GIVEN: I navigate to the Ghost admin page
        // AND: I login to Ghost with user and password
        adminRegisterPage.setupAdminAccount(
            propertiesEnv.ADMIN_NAME,
            propertiesEnv.REGISTER_PAGE_SITE_NAME,
            propertiesEnv.USERNAME,
            propertiesEnv.PASSWORD
        );
        // AND: I get the Mockaroo datappol using API
        postsPage.getMockaroo('post_title_naughty').then((response) => {
            const titles = response.body;
            cy.log("🦘 Mockaroo Titles:", JSON.stringify(titles));

            // AND: Creo y publico un post para cada título
            for (const titleObj of titles) {
                const title = titleObj.title;
                // WHEN: I click on new post button
                postsPage.clickNewPost();
                // AND: I enter post naughty title
                postsPage.enterTitlePost(title);
                // AND: I enter a valid body text
                postsPage.enterBodyPost(bodyTextPost);
                // AND: I publish the post
                postsPage.clickOnPublishButton();
                postsPage.reviewNewPost();
                postsPage.publishNewPost();
                postsPage.closePublishPanel();
                // THEN: I should see that the post title and status is Published
                postsPage.verifyPostExists(title, 'Published');
            }
        });
    });

    it('E006.2 - Crear un post con body text naughty y publicarlo', () => {
        propertiesEnv = Cypress.env("propertiesEnv");
        // GIVEN: I navigate to the Ghost admin page
        // AND: I login to Ghost with user and password
        adminRegisterPage.setupAdminAccount(
            propertiesEnv.ADMIN_NAME,
            propertiesEnv.REGISTER_PAGE_SITE_NAME,
            propertiesEnv.USERNAME,
            propertiesEnv.PASSWORD
        );
        // AND: I get the Mockaroo datappol using JSON file
        cy.fixture('body_text_naughty.json').then((bodyTexts) => {
            cy.log("🦘 Mockaroo Body Text:", JSON.stringify(bodyTexts));

            // AND: Creo y publico un post para cada título
            for (const bodyTextObj of bodyTexts) {
                const bodyText = bodyTextObj.body_text;
                // WHEN: I click on new post button
                postsPage.clickNewPost();
                // AND: I enter a valid post title
                postsPage.enterTitlePost(titleNewPost);
                // AND: I enter post naughty body
                postsPage.enterBodyPost(bodyText);
                // AND: I click on publish button
                // AND: I click on continue to review
                // AND: I confirm publish post
                // AND: I close publish panel
                postsPage.clickOnPublishButton();
                postsPage.reviewNewPost();
                postsPage.publishNewPost();
                postsPage.closePublishPanel();
                // THEN: I should see that the post title and status is Published
                postsPage.goToPosts();
                postsPage.ClickOnListedPost(titleNewPost, 'Published')
                postsPage.verifyPostBodyContent(bodyText);
                postsPage.goToPosts();
            }
        });
    });

    it('E010.1 - Editar un post publicado con títulos naughty y republicarlo', () => {
        propertiesEnv = Cypress.env("propertiesEnv");
        // GIVEN: I navigate to the Ghost admin page
        // AND: I login to Ghost with user and password
        adminRegisterPage.setupAdminAccount(
            propertiesEnv.ADMIN_NAME,
            propertiesEnv.REGISTER_PAGE_SITE_NAME,
            propertiesEnv.USERNAME,
            propertiesEnv.PASSWORD
        );
        // AND: I get the Mockaroo datappol using JSON file
        cy.fixture('edit_title_naughty.json').then((editedTitles) => {
            cy.log("🦘 Mockaroo Edit Titles:", JSON.stringify(editedTitles));

            for (const titleObj of editedTitles) {
                const editedTitle = titleObj.edit_title;
                // AND: I create and publish a post first
                postsPage.clickNewPost();
                // AND: I enter a valid post title
                postsPage.enterTitlePost(titleNewPost);
                postsPage.enterBodyPost(bodyTextPost);
                // AND: I publish it
                postsPage.clickOnPublishButton();
                postsPage.reviewNewPost();
                postsPage.publishNewPost();
                postsPage.closePublishPanel();
                postsPage.goToPosts();
                // AND: I open the published post
                postsPage.ClickOnListedPost(titleNewPost, "Published");
                // WHEN: I edit it with naughty titles and re-publish the post
                postsPage.enterTitlePost(editedTitle);
                postsPage.clickOnUpdatePost();
                postsPage.goToPosts();
                // THEN: I should see the edited title with Published status
                postsPage.verifyPostExists(editedTitle, 'Published');
            }
        });
    });

    it('E022.1 - Ingresar un extracto de post con 299 y 300 caracteres y publicarlo', () => {
        propertiesEnv = Cypress.env("propertiesEnv");
        // GIVEN: I navigate to the Ghost admin page
        // AND: I login to Ghost with user and password
        adminRegisterPage.setupAdminAccount(
            propertiesEnv.ADMIN_NAME,
            propertiesEnv.REGISTER_PAGE_SITE_NAME,
            propertiesEnv.USERNAME,
            propertiesEnv.PASSWORD
        );
        const excerpts = [char299, char300];
        excerpts.forEach((excerpt) => {
            // AND: I create and publish a post
            postsPage.clickNewPost();
            postsPage.enterTitlePost(titleExcerptPost);
            postsPage.enterBodyPost(bodyTextPost);
            postsPage.openPostSettingsSidebar();
            // WHEN: I enter excerpt text
            postsPage.enterExcerptText(excerpt);
            postsPage.closePostSettingsSidebar();
            // AND: I publish the post
            postsPage.clickOnPublishButton();
            postsPage.reviewNewPost();
            postsPage.publishNewPost();
            postsPage.closePublishPanel();
            postsPage.goToPosts();
            // THEN: I should see the published post
            postsPage.verifyPostExists(titleExcerptPost, 'Published');
            // AND: I should see the excerpt text as well
            postsPage.ClickOnListedPost(titleExcerptPost, 'Published');
            postsPage.openPostSettingsSidebar();
            postsPage.verifyExcerptText(excerpt);
            postsPage.goToPosts();
        });
    });

    it('E0022.2 - Ingresar un extracto de post con 301 caracteres y obtener error de limite', () => {
        propertiesEnv = Cypress.env("propertiesEnv");
        // GIVEN: I navigate to the Ghost admin page
        // AND: I login to Ghost with user and password
        adminRegisterPage.setupAdminAccount(
            propertiesEnv.ADMIN_NAME,
            propertiesEnv.REGISTER_PAGE_SITE_NAME,
            propertiesEnv.USERNAME,
            propertiesEnv.PASSWORD
        );
        // AND: I create and publish a post
        postsPage.clickNewPost();
        postsPage.enterTitlePost(titleExcerptPost);
        postsPage.enterBodyPost(bodyTextPost);
        postsPage.openPostSettingsSidebar();
        // WHEN: I enter excerpt text
        postsPage.enterExcerptText(char301);
        postsPage.closePostSettingsSidebar();
        // AND: I click on publish button
        postsPage.clickOnPublishButton();
        // THEN: I should see the validation error
        postsPage.verifyExcerptLimitError();
    });


})
