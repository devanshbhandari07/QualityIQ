import { test, expect } from '@playwright/test'
import { AccountPage } from '../../pages/AccountPage'
import { LoginPage } from '../../pages/LoginPage'


test.describe('Authentication', () => {

    test('TC-AUTH-001: Customer logs in with valid credentials', { tag: ['@smoke', '@ui', '@regression'] }, async ({ page }) => {

        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login('customer@practicesoftwaretesting.com', 'welcome01');

        await expect(page).toHaveURL('/account');

        const accountPage = new AccountPage(page);

        await expect(accountPage.title).toHaveText('My account');
        await expect(accountPage.navbar).toContainText('Jane Doe');

    });

    test('TC-AUTH-002: Admin logs in and lands on the dashboard', { tag: ['@regression', '@ui'] }, async ({ page }) => {

        const loginPage = new LoginPage(page);
        await loginPage.goto();

        await loginPage.login('admin@practicesoftwaretesting.com', 'welcome01');
        await expect(page).toHaveURL('/admin/dashboard');

        const accountPage = new AccountPage(page);

        await expect(accountPage.title).toHaveText('Sales over the years');
        await expect(accountPage.navbar).toContainText('John Doe');


    });

    test('TC-AUTH-003: Login refused with wrong password', { tag: ['@ui', '@regression'] }, async ({ page }) => {

        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login('customer@practicesoftwaretesting.com', 'xyz');

        await expect(loginPage.loginError).toContainText('Invalid email or password');
    });

    test('TC-AUTH-004: Login refused for unregistered email', { tag: ['@regression', '@ui'] }, async ({ page }) => {

        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login('abcdefg@gmail.com', 'welcome01');

        await expect(loginPage.loginError).toContainText('Invalid email or password');

    });

    test('TC-AUTH-005: Empty form shows required-field errors', { tag: ['@regression', '@ui'] }, async ({ page }) => {

        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login('', '');

        await expect(loginPage.passwordError).toContainText('Password is required');
        await expect(loginPage.emailError).toContainText('Email is required');

    });

    test('TC-AUTH-006: Invalid email format is rejected', { tag: ['@regression', '@ui'] }, async ({ page }) => {

        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login('xyz', 'welcome01');

        await expect(loginPage.emailError).toContainText('Email format is invalid');
    });

    test('TC-AUTH-007: Logged-in user can sign out', { tag: ['@regression', '@ui'] }, async ({ page }) => {

        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login('customer@practicesoftwaretesting.com', 'welcome01');

        const accountPage = new AccountPage(page);
        await accountPage.signOut();

        await expect(loginPage.page).toHaveURL('/auth/login');
        await expect(accountPage.signInLink).toBeVisible();
        await expect(accountPage.navbar).not.toBeVisible();

    });

});