import {PostPage} from './pageObject/posts';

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
        // GIVEN: I navigate to the Ghost admin page
        // AND: I login to Ghost with user and password
        // WHEN: I click on new post button
        postsPage.clickNewPost()
        // AND: I enter post title
        // AND: I enter post body
        postsPage.enterTitlePost(titleNewPost)
        postsPage.enterBodyPost(bodyTextPost)
        // AND: I click on publish button
        // AND: I click on continue to review
        // AND: I confirm publish post
        // AND: I close publish panel
        postsPage.publishNewPost()
        // THEN: I should see that the post title and status is Published
        postsPage.verifyPostExists(titleNewPost, 'Published')
    });

    it('E007 - Como autor creo un draft post', () => {
        // GIVEN: I navigate to the Ghost admin page
        // AND: I login to Ghost with user and password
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

    it('E008 - Como autor borro un published post', () => {
        // GIVEN: I navigate to the Ghost admin page
        // AND: I login to Ghost with user and password
        // AND: I create and publish a post
        postsPage.clickNewPost();
        postsPage.enterTitlePost(titleDeletePublishedPost);
        postsPage.enterBodyPost(bodyTextPost);
        postsPage.publishNewPost()
        // AND: I go to Post page
        postsPage.goToPosts();
        // WHEN: I right click on the published post with title
        postsPage.rightClickOnListedPost(titleDeletePublishedPost, 'Published')
        // AND: I click and confirm to delete the post
        postsPage.deletePost()
        // THEN: I should not see the draft post with title
        postsPage.verifyPostNotExists(titleDeletePublishedPost, 'Published')
    })

    it('E009 - Como autor borro un draft post', () => {
        // GIVEN: I navigate to the Ghost admin page
        // AND: I login to Ghost with user and password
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
    })

    it('E010 - Como autor edito y republico un published post', () => {
        // GIVEN: I navigate to the Ghost admin page
        // AND: I login to Ghost with user and password
        // AND: I create and publish a post
        postsPage.clickNewPost();
        postsPage.enterTitlePost(titleNewPost);
        postsPage.enterBodyPost(bodyTextPost);
        postsPage.publishNewPost()
        // AND: I go to Post page
        postsPage.goToPosts();
        // WHEN: I click on analytics button of the first post
        postsPage.clickAnalyticsButton()
        // AND: I click on edit post option from actions button
        postsPage.clickEditPostFromActions();
        // ANDD: I edit post title and body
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
