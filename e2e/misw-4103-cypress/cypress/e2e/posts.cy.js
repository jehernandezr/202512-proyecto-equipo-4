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

    it('Como autor creo un nuevo post y lo publico', () => {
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

    it('Como autor creo un draft post', () => {
        // GIVEN: I navigate to the Ghost admin page
        // AND: I login to Ghost with user and password
        // WHEN: I click on new post button
        postsPage.clickNewPost();
        // AND: I enter post title
        // AND: I enter post body
        postsPage.enterTitlePost(titleDraftPost);
        postsPage.enterBodyPost(bodyTextPost);
        // AND: I click on back to posts
        postsPage.backPosts()
        // THEN: I should see that the post title and status is Draft
        postsPage.verifyPostExists(titleDraftPost, 'Draft')
    });
})
