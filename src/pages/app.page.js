import { MainPage, RegisterPage, ArticlPage, SettingsPage, AuthPage } from './index';


export class App {
    constructor(page) {
        this.page = page;
        this.mainPage = new MainPage(page);
        this.registerPage = new RegisterPage(page);
        this.settingsPage = new SettingsPage(page);
        this.articlPage = new ArticlPage(page);
        this.authPage = new AuthPage(page);
        this.articlPage = new ArticlPage(page);
    }

};

