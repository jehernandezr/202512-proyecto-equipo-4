import {PostPage} from './pageObject/posts';
import {setScenarioId, takeStepScreenshot} from "../support/screenshot";


const postsPage = new PostPage();

describe('Posts', () => {
    const titleNewPost = "Title New Post [test]";
    const titleDraftPost = "Title Draft Post [test]";
    const titleDeletePublishedPost = "Title Delete Published Post [test]";
    const titleDeleteDraftPost = "Title Delete Draft Post [test]";
    const titleEditPublishedPost = "Title Edit Published Post [test]";
    const bodyTextPost = 'Body Text Post [test]';
    const bodyEditTextPost = "Body Edit Text Post [test]";

    beforeEach(() => {
        cy.visit('http://localhost:2368/ghost/#/signin');
        cy.get('#identification').type('equipo-4@email.com');
        cy.get('#password').type('Uniandes123.');
        cy.get('button.login').click();
        cy.wait(1000);
    })

    it('E006 - Como autor creo un nuevo post y lo publico', () => {
        setScenarioId('e006');
        // GIVEN: I navigate to the Ghost admin page
        // AND: I login to Ghost with user and password
        // WHEN: I click on new post button
        postsPage.clickNewPost();
        takeStepScreenshot('stp1');
        // AND: I enter post title
        // AND: I enter post body
        postsPage.enterTitlePost(titleNewPost);
        postsPage.enterBodyPost(bodyTextPost);
        takeStepScreenshot('stp2');
        // AND: I click on publish button
        // AND: I click on continue to review
        // AND: I confirm publish post
        // AND: I close publish panel
        postsPage.clickOnPublishButton();
        postsPage.reviewNewPost();
        postsPage.publishNewPost();
        takeStepScreenshot('stp3');
        postsPage.closePublishPanel();
        takeStepScreenshot('stp4');
        // THEN: I should see that the post title and status is Published
        postsPage.verifyPostExists(titleNewPost, 'Published');
        takeStepScreenshot('stp5');
    });

    it('E007 - Como autor elimino un published post', () => {
        setScenarioId('e007');
        // GIVEN: I navigate to the Ghost admin page
        // AND: I login to Ghost with user and password
        // AND: I create and publish a post
        postsPage.clickNewPost();
        takeStepScreenshot('stp1');
        postsPage.enterTitlePost(titleDeletePublishedPost);
        postsPage.enterBodyPost(bodyTextPost);
        takeStepScreenshot('stp2');
        postsPage.clickOnPublishButton();
        postsPage.reviewNewPost();
        postsPage.publishNewPost();
        takeStepScreenshot('stp3');
        postsPage.closePublishPanel();
        takeStepScreenshot('stp4');
        // AND: I go to Post page
        postsPage.goToPosts();
        takeStepScreenshot('stp5');
        // WHEN: I click on the published post with title
        postsPage.ClickOnListedPost(titleDeletePublishedPost, 'Published')
        takeStepScreenshot('stp6');
        // AND: I click to the sidebar button
        postsPage.openPostSettingsSidebar()
        takeStepScreenshot('stp7');
        // AND: I delete the published post
        postsPage.clickOnDeleteButton()
        postsPage.clickOnDeleteToConfirm()
        takeStepScreenshot('stp8');
        // THEN: I should not see the draft post with title
        postsPage.verifyPostNotExists(titleDeletePublishedPost, 'Published')
        postsPage.goToPosts();
        takeStepScreenshot('stp9');
    })

    it('E008 - Como autor creo un draft post', () => {
        setScenarioId('e008');
        // GIVEN: I navigate to the Ghost admin page
        // AND: I login to Ghost with user and password
        // WHEN: I click on new post button
        postsPage.clickNewPost();
        takeStepScreenshot('stp1');
        // AND: I enter post title
        // AND: I enter post body
        postsPage.enterTitlePost(titleDraftPost);
        postsPage.enterBodyPost(bodyTextPost);
        takeStepScreenshot('stp2');
        // AND: I click on back to posts
        postsPage.goToPosts()
        // THEN: I should see that the post title and status is Draft
        postsPage.verifyPostExists(titleDraftPost, 'Draft')
        takeStepScreenshot('stp3');
    });

    it('E009 - Como autor elimino un draft post', () => {
        setScenarioId('e009');
        // GIVEN: I navigate to the Ghost admin page
        // AND: I login to Ghost with user and password
        // AND: I create and publish a post
        postsPage.clickNewPost();
        takeStepScreenshot('stp1');
        postsPage.enterTitlePost(titleDeleteDraftPost);
        postsPage.enterBodyPost(bodyTextPost);
        takeStepScreenshot('stp2');
        // AND: I go to Post page
        postsPage.goToPosts();
        takeStepScreenshot('stp3');
        // WHEN: I right click on the published post with title
        postsPage.rightClickOnListedPost(titleDeleteDraftPost, 'Draft')
        takeStepScreenshot('stp4');
        // AND: I click and confirm to delete the post
        postsPage.deletePost()
        takeStepScreenshot('stp5');
        // THEN: I should not see the draft post with title
        postsPage.verifyPostNotExists(titleDeleteDraftPost, 'Draft')
        postsPage.goToPosts();
        takeStepScreenshot('stp6');
    })

    it('E010 - Como autor edito y republico un published post', () => {
        setScenarioId('e010');
        // GIVEN: I navigate to the Ghost admin page
        // AND: I login to Ghost with user and password
        // AND: I create and publish a post
        postsPage.clickNewPost();
        takeStepScreenshot('stp1');
        postsPage.enterTitlePost(titleNewPost);
        postsPage.enterBodyPost(bodyTextPost);
        takeStepScreenshot('stp2');
        postsPage.clickOnPublishButton();
        postsPage.reviewNewPost();
        postsPage.publishNewPost();
        takeStepScreenshot('stp3');
        postsPage.closePublishPanel();
        takeStepScreenshot('stp4');
        // AND: I go to Post page
        postsPage.goToPosts();
        takeStepScreenshot('stp5');
        // WHEN: I click on analytics button of the first post
        postsPage.clickAnalyticsButton()
        takeStepScreenshot('stp6');
        // AND: I click on edit post option from actions button
        postsPage.clickEditPostFromActions();
        takeStepScreenshot('stp7');
        // AND: I edit post title and body
        postsPage.enterTitlePost(titleEditPublishedPost);
        postsPage.enterBodyPost(bodyEditTextPost);
        takeStepScreenshot('stp8');
        // AND: I click on update button
        postsPage.clickUpdatePost();
        takeStepScreenshot('stp09');
        // AND: I go to Post page
        postsPage.goToPosts();
        takeStepScreenshot('stp10');
        // THEN: I should see that the post title and status is Published
        postsPage.verifyPostExists(titleEditPublishedPost, 'Published')
        takeStepScreenshot('stp11');
    })
})
