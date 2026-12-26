import { type Page, type Locator } from "@playwright/test";

export class AccountPage {

    readonly page: Page;
    readonly title: Locator;
    readonly navMenu: Locator;
    readonly signOutLink: Locator;
    readonly signInLink: Locator;

    constructor(page: Page) {

        this.page = page;
        this.title = page.getByTestId('page-title');
        this.navMenu = page.getByTestId('nav-menu');
        this.signOutLink = page.getByTestId('nav-sign-out');
        this.signInLink = page.getByTestId('nav-sign-in');

    }
   async signOut() {
   await this.navMenu.click();
   await this.signOutLink.click();
}
}