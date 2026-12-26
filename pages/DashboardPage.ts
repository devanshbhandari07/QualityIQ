import { type Page, type Locator } from "@playwright/test"

export class DashboardPage{

    readonly page:Page;
    readonly title:Locator;
    readonly navMenu:Locator;

    constructor(page:Page){

        this.page = page;
        this.title = page.getByTestId('page-title');
        this.navMenu = page.getByTestId('nav-menu');

    };

};