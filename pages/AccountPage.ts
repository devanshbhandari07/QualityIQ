import { type Page, type Locator } from "@playwright/test";

export class AccountPage{

    readonly page:Page;
    readonly title:Locator;
    readonly navbar: Locator;

    constructor(page:Page){

        this.page = page;
        this.title = page.getByTitle('account');
        this.navbar = page.getByTestId('nav-menu');
        
    }

}