import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/loginpage';

test.describe('Login', () => {

  test('TC-LOGIN-001: Valid user can log in', { tag: ['@smoke', '@regression', '@ui'] }, async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');
  });

  test('TC-LOGIN-002: Login refused with wrong password',{tag: ['@smoke','@regression','@ui']},async({page})=>{

    const loginpage = new LoginPage(page);

    await loginpage.goto();

    await loginpage.login('standard_user','xyz');
    await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Username and password do not match any user in this service');

  });

});