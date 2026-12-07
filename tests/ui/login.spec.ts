import {test , expect} from '@playwright/test'

test.describe('Login',()=>{

    test('TC-LOGIN-001: Valid user can login',{tag:['@smoke','@regression','@ui']},async({page})=>{

        await page.goto('https://www.saucedemo.com/');
        await page.getByPlaceholder('Username').fill('standard_user');
        await page.getByPlaceholder('Password').fill('secret_sauce');
        await page.getByRole('button',{name:'Login'}).click();

        await expect(page).toHaveURL(/inventory/);
        await expect(page.locator('[data-test="title"]')).toHaveText('Products');

    })
})