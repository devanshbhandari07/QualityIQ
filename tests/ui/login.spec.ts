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

});