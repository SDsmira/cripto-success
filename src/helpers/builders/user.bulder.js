import { faker } from '@faker-js/faker';

export class UserBuilder {
    addBio () {
        this.userBio = faker.music.genre();
        return this;
    }
    addEmail () {
        this.userEmail = faker.internet.email();
        return this;
    }
    addName () {
        this.userName = faker.person.firstName('male')
        return this;
    }
    addPassword () {
        this.userPassword = faker.internet.password({ length: 20 });
        return this;
    }
    addTitle () {
        this.title = faker.internet.exampleEmail();
        return this;
    }
    addArtAbout () {
        this.artAbout = faker.book.genre();
        return this;
    }
    addArticlThing () {
        this.articlThing = faker.book.publisher();
        return this;
    }
    addTag () {
        this.tag = faker.book.author();
        return this;
    }
    generate () {
        const copied = structuredClone ( 
        {
            userBio: this.userBio,
            userName : this.userName,
            userEmail : this.userEmail,
            userPassword : this.userPassword,
            titl: this.title,
            artAbout: this.artAbout,
            articlThing: this.articlThing,
            tag : this.tag,
        } 
    );
    return copied;
}
}




