import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { AuthPage } from '../src/pages/auth.page';
import { MainPage } from '../src/pages/main.page';
import { SettingsPage } from '../src/pages/settings.page';

const url = 'https://realworld.qa.guru/#/';
const authEmail = 'smirra1998@mail.ru';
const authPassword = '1234567';
const checkName = 'DimmaSmirra';

let newUser = {
    userBio : faker.music.genre(),
    userName : faker.person.firstName('male'),
    userEmail : faker.internet.email(),
    userPassword : faker.internet.password({ length: 20 })
};  


test.describe('Authorization', () => {
    test.beforeEach('Auth', async ({page}) => {
      const authPage = new AuthPage(page);
      const mainPage = new MainPage(page);

      await authPage.open(url);
      await mainPage.auth();
      await authPage.auth(authEmail, authPassword)
      await expect(page.getByRole('navigation')).toContainText(checkName);
 });   


  test('chenge Bio', async ({page}) => {

    const settingsPage = new SettingsPage(page);
    let bioDate = faker.music.artist();


    await settingsPage.open(url);
    await settingsPage.bio(bioDate);
    await expect(page.getByPlaceholder('Short bio about you')).toContainText(bioDate);
});
});

test.describe('ChengePassword and check', () => {
    test('chengPassword', async ({page}) => {
        
      const settingPage = new SettingsPage(page);
      

      await settingsPage.open(url);
      await settingsPage.chengePassword(newUser.userPassword);
      await settingsPage.auth(authEmail, newUser.userPassword);
      
    });
});

//test.describe('Chenge Bio', () => {
