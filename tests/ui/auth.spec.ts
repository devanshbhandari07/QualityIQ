import { test, expect } from '@playwright/test'
import { AccountPage } from '../../pages/AccountPage'
import { LoginPage } from '../../pages/LoginPage'
import { DashboardPage } from '../../pages/DashboardPage';
import { loginRules, users } from '../../test-data/users'; 
import { invalidlogin } from '../../test-data/users';
import { createUser } from '../../helpers/users-api';

test.describe('Authentication', () => {

    test('TC-AUTH-001: Customer logs in with valid credentials', { tag: ['@smoke', '@ui', '@regression'] }, async ({ page }) => {

        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login(users.customer.email, users.customer.password);

        await expect(page).toHaveURL('/account');

        const accountPage = new AccountPage(page);

        await expect(accountPage.title).toHaveText('My account');
        await expect(accountPage.navMenu).toContainText(users.customer.name);

    });

    test('TC-AUTH-002: Admin logs in and lands on the dashboard', { tag: ['@smoke','@regression', '@ui'] }, async ({ page }) => {

        const loginPage = new LoginPage(page);
        await loginPage.goto();

        await loginPage.login(users.admin.email, users.admin.password);
        await expect(page).toHaveURL('/admin/dashboard');

        const dashboardPage = new DashboardPage(page);

        await expect(dashboardPage.title).toHaveText('Sales over the years');
        await expect(dashboardPage.navMenu).toContainText('John Doe');


    });

    test('TC-AUTH-003: Login refused with wrong password', { tag: ['@ui', '@regression'] }, async ({ page,request }) => {

        const user = await createUser(request);

        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login(user.email, invalidlogin.wrongPassword);

        await expect(loginPage.loginError).toHaveText('Invalid email or password');
        await expect(loginPage.page).toHaveURL('/auth/login');
    });

    test('TC-AUTH-004: Login refused for unregistered email', { tag: ['@regression', '@ui'] }, async ({ page }) => {

        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login(invalidlogin.unregisteredEmail,invalidlogin.wrongPassword);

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
        await loginPage.login(invalidlogin.invalidEmailFormat, invalidlogin.wrongPassword);

        await expect(loginPage.emailError).toHaveText('Email format is invalid');
        await expect(loginPage.page).toHaveURL('/auth/login');
    });

    test('TC-AUTH-007: Logged-in user can sign out', { tag: ['@regression', '@ui'] }, async ({ page }) => {

        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login(users.customer.email,users.customer.password);

        const accountPage = new AccountPage(page);
        await accountPage.signOut();

        await expect(loginPage.page).toHaveURL('/auth/login');
        await expect(accountPage.signInLink).toBeVisible();
        await expect(accountPage.navMenu).not.toBeVisible();

    });

    test('TC-AUTH-008:  Account locks after repeated failed logins',{tag: ['@regression', '@ui']}, async({page , request})=>{

        const loginPage = new LoginPage(page);
        const user = await createUser(request);

        await loginPage.goto();
        
        for(let attempt =1; attempt<=loginRules.maxFailedAttempts; attempt++){

            await loginPage.login(user.email,invalidlogin.wrongPassword);
            await expect(loginPage.loginError).toHaveText('Invalid email or password');

        }
        await loginPage.login(user.email,invalidlogin.wrongPassword);
        await expect(loginPage.loginError).toHaveText('Account locked, too many failed attempts. Please contact the administrator.');

        await loginPage.login(user.email,user.password);
        await expect(loginPage.loginError).toHaveText('Account locked, too many failed attempts. Please contact the administrator.');

    });

});