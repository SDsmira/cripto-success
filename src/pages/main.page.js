import {BasePage} from './base.page'

export class MainPage extends BasePage {
    constructor (page) {
        super(page);
        this.logo = this.page.locator('.navbar-brand')
        this.signupButton = this.page.getByRole('link', { name: 'Sign up' });
        this.authButton = this.page.getByRole('link', { name: 'Login' });
    }
async register () {
    await this.signupButton.click()
}    

async auth () {
    await this.authButton.click();
}
}