import { test, expect } from '@playwright/test'
import { AccountPage } from '../../pages/AccountPage'
import { LoginPage } from '../../pages/LoginPage'
import { DashboardPage } from '../../pages/DashboardPage';


test.describe('Authentication', () => {

    test('TC-AUTH-001: Customer logs in with valid credentials', { tag: ['@smoke', '@ui', '@regression'] }, async ({ page }) => {
        test.skip(!!process.env.CI, 'Cloudflare bot check blocks /account in CI; fix: run Toolshop in Docker');

        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login('customer@practicesoftwaretesting.com', 'welcome01');

        await expect(page).toHaveURL('/account');

        const accountPage = new AccountPage(page);

        await expect(accountPage.title).toHaveText('My account');
        await expect(accountPage.navMenu).toContainText('Jane Doe');

    });

    test('TC-AUTH-002: Admin logs in and lands on the dashboard', { tag: ['@smoke','@regression', '@ui'] }, async ({ page }) => {
        test.skip(!!process.env.CI, 'Cloudflare bot check blocks /account in CI; fix: run Toolshop in Docker');

        const loginPage = new LoginPage(page);
        await loginPage.goto();

        await loginPage.login('admin@practicesoftwaretesting.com', 'welcome01');
        await expect(page).toHaveURL('/admin/dashboard');

        const dashboardPage = new DashboardPage(page);

        await expect(dashboardPage.title).toHaveText('Sales over the years');
        await expect(dashboardPage.navMenu).toContainText('John Doe');


    });

    test('TC-AUTH-003: Login refused with wrong password', { tag: ['@ui', '@regression'] }, async ({ page }) => {

        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login('customer@practicesoftwaretesting.com', 'xyz');

        await expect(loginPage.loginError).toHaveText('Invalid email or password');
        await expect(loginPage.page).toHaveURL('/auth/login');
    });

    test('TC-AUTH-004: Login refused for unregistered email', { tag: ['@regression', '@ui'] }, async ({ page }) => {

        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login('abcdefg@gmail.com', 'welcome01');

        await expect(loginPage.loginError).toHaveText('Invalid email or password');
        await expect(loginPage.page).toHaveURL('/auth/login');

    });

    test('TC-AUTH-005: Empty form shows required-field errors', { tag: ['@regression', '@ui'] }, async ({ page }) => {

        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login('', '');

        await expect(loginPage.passwordError).toHaveText('Password is required');
        await expect(loginPage.emailError).toHaveText('Email is required');
        await expect(loginPage.page).toHaveURL('/auth/login');

    });

    test('TC-AUTH-006: Invalid email format is rejected', { tag: ['@regression', '@ui'] }, async ({ page }) => {

        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login('xyz', 'welcome01');

        await expect(loginPage.emailError).toHaveText('Email format is invalid');
        await expect(loginPage.page).toHaveURL('/auth/login');
    });

    test('TC-AUTH-007: Logged-in user can sign out', { tag: ['@regression', '@ui'] }, async ({ page }) => {
        test.skip(!!process.env.CI, 'Cloudflare bot check blocks /account in CI; fix: run Toolshop in Docker');

        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login('customer@practicesoftwaretesting.com', 'welcome01');

        const accountPage = new AccountPage(page);
        await accountPage.signOut();

        await expect(loginPage.page).toHaveURL('/auth/login');
        await expect(accountPage.signInLink).toBeVisible();
        await expect(accountPage.navMenu).not.toBeVisible();

    });

});