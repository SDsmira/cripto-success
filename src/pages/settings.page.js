import { BasePage } from "./base.page";

export class SettingsPage extends BasePage {
    constructor (page) {
        super(page);
        this.buttonForSettings = this.page.locator('.user-pic');
        this.goSetting = this.page.getByRole('link', { name: 'Settings' });
        this.chengBio = this.page.getByPlaceholder('Short bio about you');
        this.changePassword = this.page.locator('.form-control.formcontrollg')
        this.updateButton = this.page.locator('.btn.btn-lg.btn-primary.pull-xs-right');
        this.logOutButton = this.page.locator('.ion-log-out')
        this.userAuthEmail = this.page.getByPlaceholder('Email');
        this.authUserPassword = this.page.getByPlaceholder('Password');
        this.buttonToLogin = this.page.getByRole('button', { name: 'Login' });

    }
    async bio (bioDate) {
        await this.buttonForSettings.click();
        await this.goSetting.click();
        await this.chengBio.click();
        await this.chengBio.fill(bioDate);
        await this.updateButton.click();
    }
    async chengePassword (userPassword) {
        await this.buttonForSettings.click();
        await this.goSetting.click();
        await this.changePassword.click();
        await this.changePassword.fill(userPassword);
        await this.updateButton.click();
        await this.goSetting.click();
        await this.logOutButton.click();
        
    }
    async auth () {
        await this.userAuthEmail.click();
        await this.userAuthEmail.fill(authEmail);
        await this.authUserPassword.click();
        await this.authUserPassword.fill(authPassword);
        await this.buttonToLogin.click();
    }
}