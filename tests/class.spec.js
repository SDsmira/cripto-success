import { test, expect } from '@playwright/test';
import { UserBuilder } from '../src/helpers/builders/user.bulder';
import { App } from '../src/pages/index'

const url = "https://realworld.qa.guru/#/"
let newUser;
let app;

test.describe('Regestration', () => {
    test.beforeEach('reg', async ({ page }) => {

    app = new App(page);
    newUser = new UserBuilder().addName().addEmail().addPassword().generate();       
    
    await app.mainPage.open(url);
    
    await app.mainPage.register();
    await app.registerPage.register(newUser.userName, newUser.userEmail, newUser.userPassword);   
    });


    test('chenge Bio', async ({page}) => {

        newUser = new UserBuilder().addBio().generate();
        app = new App(page);
        


    await app.settingsPage.open(url);
    await app.settingsPage.bio(newUser.userBio);
    await expect(page.getByPlaceholder('Short bio about you')).toContainText(newUser.userBio);
    });


    test('wright articl and check', async ({page}) => {

        newUser = new UserBuilder().addTitle().addArtAbout().addArticlThing().addTag().generate();
        app = new App(page);

        await app.articlPage.open(url);
        await app.articlPage.publish(newUser.titl, newUser.artAbout, newUser.articlThing, newUser.tag);
        await expect(page.getByRole('heading')).toContainText(newUser.titl);
        await expect(page.getByRole('paragraph')).toContainText(newUser.articlThing);
    });
});




