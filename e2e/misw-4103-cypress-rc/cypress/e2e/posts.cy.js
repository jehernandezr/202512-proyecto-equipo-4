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

    it('E007 - Como autor creo y publico un post con excerpts válidos de 299 y 300 caracteres', () => {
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
            // WHEN: I enter excerpt field
            postsPage.enterExcerptText(excerpt);
            postsPage.closePostSettingsSidebar();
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
            postsPage.openPostSettingsSidebar();
            postsPage.verifyExcerptText(excerpt);
            postsPage.goToPosts();
        });
    });

    it('E007 - Como autor creo y publico un post con excerpts válidos de 299 y 300 caracteres', () => {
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
        // WHEN: I enter excerpt field
        postsPage.enterExcerptText(char301);
        postsPage.closePostSettingsSidebar();
        // AND: I click on publish button
        postsPage.clickOnPublishButton();
        // THEN: I should see the validation error
        postsPage.verifyExcerptLimitError();
    });

    it('E007 - Como autor elimino un published post', () => {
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
        postsPage.getFaker(5).then((response) => {
            const excerpts = response.body;
            cy.log("🐼 Faker Excerpts:", JSON.stringify(excerpts));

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

    it('E006.1 - Como autor creo un nuevo post con titulos naughty y lo publico', () => {
        propertiesEnv = Cypress.env("propertiesEnv");
        // GIVEN: I navigate to the Ghost admin page
        // AND: I login to Ghost with user and password
        adminRegisterPage.setupAdminAccount(
            propertiesEnv.ADMIN_NAME,
            propertiesEnv.REGISTER_PAGE_SITE_NAME,
            propertiesEnv.USERNAME,
            propertiesEnv.PASSWORD
        );
        postsPage.getMockaroo('post_title_naughty').then((response) => {
            const titles = response.body;
            cy.log("🦘 Mockaroo Titles:", JSON.stringify(titles));

            // AND: Creo y publico un post para cada título
            for (const titleObj of titles) {
                const title = titleObj.title;
                // WHEN: I click on new post button
                postsPage.clickNewPost();
                // AND: I enter post title
                // AND: I enter post body
                postsPage.enterTitlePost(title);
                postsPage.enterBodyPost(bodyTextPost);
                // AND: I click on publish button
                // AND: I click on continue to review
                // AND: I confirm publish post
                // AND: I close publish panel
                postsPage.clickOnPublishButton();
                postsPage.reviewNewPost();
                postsPage.publishNewPost();
                postsPage.closePublishPanel();
                // THEN: I should see that the post title and status is Published
                postsPage.verifyPostExists(title, 'Published');
            }
        });
    });

    it('E006.2 - Como autor creo un nuevo post con body text naughty y lo publico', () => {
        propertiesEnv = Cypress.env("propertiesEnv");
        // GIVEN: I navigate to the Ghost admin page
        // AND: I login to Ghost with user and password
        adminRegisterPage.setupAdminAccount(
            propertiesEnv.ADMIN_NAME,
            propertiesEnv.REGISTER_PAGE_SITE_NAME,
            propertiesEnv.USERNAME,
            propertiesEnv.PASSWORD
        );
        cy.fixture('body_text_naughty.json').then((bodyTexts) => {
            cy.log("🦘 Mockaroo Body Text:", JSON.stringify(bodyTexts));

            // AND: Creo y publico un post para cada título
            for (const bodyTextObj of bodyTexts) {
                const bodyText = bodyTextObj.body_text;
                // WHEN: I click on new post button
                postsPage.clickNewPost();
                // AND: I enter post title
                // AND: I enter post body
                postsPage.enterTitlePost(titleNewPost);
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
})
