import{test,expect} from '@playwright/test'
import { AccountPage } from '../../pages/AccountPage'
import { LoginPage } from '../../pages/LoginPage'


test.describe('Authentication', () => {

test('TC-AUTH-001: Customer logs in with valid credentials', {tag:['@smoke','@ui','@regression']},async({page})=>{

    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('customer@practicesoftwaretesting.com','welcome01');
    await expect(page).toHaveURL('/account');

    const accountPage = new AccountPage(page);
    await expect(accountPage.title).toHaveText('My account');
    await expect(accountPage.navbar).toContainText('Jane Doe');

});
});