import { BasePage } from "./base.page";



export class AuthPage extends BasePage {
    constructor (page) {
        super(page);
        this.userAuthEmail = this.page.getByPlaceholder('Email');
        this.authUserPassword = this.page.getByPlaceholder('Password');
        this.buttonToLogin = this.page.getByRole('button', { name: 'Login' });
    }
    async auth (authEmail, authPassword) {
        
        await this.userAuthEmail.click();
        await this.userAuthEmail.fill(authEmail);
        await this.authUserPassword.click();
        await this.authUserPassword.fill(authPassword);
        await this.buttonToLogin.click();
    }
}

