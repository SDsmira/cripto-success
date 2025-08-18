import { BasePage } from './base.page'

export class ArticlPage extends BasePage {
    constructor (page) {
        super(page);
        this.buttonGetArt = this.page.getByRole('link', { name: 'New Article' });
        this.artTitl = this.page.getByPlaceholder('Article Title');
        this.artAbout = this.page.getByPlaceholder("What's this article about?");
        this.articl = this.page.getByPlaceholder('Write your article (in markdown)');
        this.finalTag = this.page.getByPlaceholder('Enter tags');
        this.buttonToPublish = this.page.locator('.btn.btn-lg.pull-xs-right.btn-primary');

    }
    async publish (titl, artAbout, articlThing, tag) {
        await this.buttonGetArt.click();
        await this.artTitl.click();
        await this.artTitl.fill(titl);
        await this.artAbout.click();
        await this.artAbout.fill(artAbout);
        await this.articl.click();
        await this.articl.fill(articlThing);
        await this.finalTag.click();
        await this.finalTag.fill(tag);
        await this.buttonToPublish.click();
    }
}
