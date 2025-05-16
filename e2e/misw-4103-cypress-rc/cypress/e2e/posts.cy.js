import {PostPage} from './pageObject/posts';
import {AdminRegisterPage} from "./pageObject/AdminRegister";
import {faker} from '@faker-js/faker'

describe('Posts', () => {
    const titleNewPost = "Title New Post [test]";
    const titleDraftPost = "Title Draft Post [test]";
    const titleDeletePublishedPost = "Title Delete Published Post [test]";
    const titleDeleteDraftPost = "Title Delete Draft Post [test]";
    const titleEditPublishedPost = "Title Edit Published Post [test]";
    const titleExcerptPost = "Title Excerpt Post test";
    const bodyTextPost = 'Body Text Post [test]';
    const bodyEditTextPost = "Body Edit Text Post [test]";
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
    })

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



    it('E008 - Como autor creo un draft post', () => {
        propertiesEnv = Cypress.env("propertiesEnv");
        // GIVEN: I navigate to the Ghost admin page
        // AND: I login to Ghost with user and password
        adminRegisterPage.setupAdminAccount(
            propertiesEnv.ADMIN_NAME,
            propertiesEnv.REGISTER_PAGE_SITE_NAME,
            propertiesEnv.USERNAME,
            propertiesEnv.PASSWORD
        );
        // WHEN: I click on new post button
        postsPage.clickNewPost();
        // AND: I enter post title
        // AND: I enter post body
        postsPage.enterTitlePost(titleDraftPost);
        postsPage.enterBodyPost(bodyTextPost);
        // AND: I click on back to posts
        postsPage.goToPosts()
        // THEN: I should see that the post title and status is Draft
        postsPage.verifyPostExists(titleDraftPost, 'Draft')
    });

    it('E009 - Como autor elimino un draft post', () => {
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
        postsPage.enterTitlePost(titleDeleteDraftPost);
        postsPage.enterBodyPost(bodyTextPost);
        // AND: I go to Post page
        postsPage.goToPosts();
        // WHEN: I right click on the published post with title
        postsPage.rightClickOnListedPost(titleDeleteDraftPost, 'Draft')
        // AND: I click and confirm to delete the post
        postsPage.deletePost()
        // THEN: I should not see the draft post with title
        postsPage.verifyPostNotExists(titleDeleteDraftPost, 'Draft')
        postsPage.goToPosts();
    })

    it('E010 - Como autor edito y republico un published post', () => {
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
        postsPage.enterTitlePost(titleNewPost);
        postsPage.enterBodyPost(bodyTextPost);
        postsPage.clickOnPublishButton();
        postsPage.reviewNewPost();
        postsPage.publishNewPost();
        postsPage.closePublishPanel();
        // AND: I go to Post page
        postsPage.goToPosts();
        // WHEN: I click on analytics button of the first post
        postsPage.clickAnalyticsButton()
        // AND: I click on edit post option from actions button
        postsPage.clickEditPostFromActions();
        // AND: I edit post title and body
        postsPage.enterTitlePost(titleEditPublishedPost);
        postsPage.enterBodyPost(bodyEditTextPost);
        // AND: I click on update button
        postsPage.clickUpdatePost();
        // AND: I go to Post page
        postsPage.goToPosts();
        // THEN: I should see that the post title and status is Published
        postsPage.verifyPostExists(titleEditPublishedPost, 'Published')
    })
})
