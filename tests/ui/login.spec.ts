import { test, expect } from '@playwright/test';
import { SauceDemoLoginPage } from '../../pages/SauceDemoLoginPage';

test.describe('Login', () => {

  test('TC-LOGIN-001: Valid user can log in', { tag: ['@smoke', '@regression', '@ui'] }, async ({ page }) => {
    const loginPage = new SauceDemoLoginPage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');
  });

  test('TC-LOGIN-002: Login refused with wrong password',{tag: ['@regression','@ui']},async({page})=>{

    const loginpage = new SauceDemoLoginPage(page);

    await loginpage.goto();

    await loginpage.login('standard_user','xyz');
    await expect(loginpage.errorMessage).toHaveText('Epic sadface: Username and password do not match any user in this service');

  });

  test('TC-LOGIN-003: Login refused with unknown username', {tag:['@regression', '@ui']}, async({page})=>{

    const loginpage = new SauceDemoLoginPage(page);

    await loginpage.goto();
    await loginpage.login('xyz','secret_sauce');
    await expect(loginpage.errorMessage).toHaveText('Epic sadface: Username and password do not match any user in this service');
    
  });

  test('TC-LOGIN-004: Locked-out user cannot log in',{tag:['@regression','@ui']}, async ({page})=>{

    const loginpage = new SauceDemoLoginPage(page);

    await loginpage.goto()
    await loginpage.login('locked_out_user','secret_sauce');
    await expect(loginpage.errorMessage).toHaveText('Epic sadface: Sorry, this user has been locked out.');

  });

  test('TC-LOGIN-005:	Login refused with empty username',{tag:['@regression','@ui']},async({page})=>{

    const loginpage = new SauceDemoLoginPage(page);

    await loginpage.goto();
    await loginpage.login('','secret_sauce');

    await expect(loginpage.errorMessage).toHaveText('Epic sadface: Username is required');

  });

  test('TC-LOGIN-006:	Login refused with empty password',{tag:['@regression','@ui']}, async({page})=>{

    const loginpage = new SauceDemoLoginPage(page);
    await loginpage.goto();
    await loginpage.login('standard_user','');
    await expect(loginpage.errorMessage).toHaveText('Epic sadface: Password is required');

  });


});