import { test, expect } from '@playwright/test';

test('Verify Playwright homepage', async ({ page }) => {

  await page.goto('https://playwright.dev/');

  await expect(page).toHaveTitle(/Playwright/);

  const getStartedButton = page.getByRole('link', { name: 'Get started' });
  const getstarted =  page.getByRole("link",{name:'Get started'});
  const searchbutton = page.getByRole("button",{name:'Search (Control+k)'});
  const searchbox = page.getByPlaceholder("Search docs");
  const locator = page.getByRole("link",{name:'Locators'});

  await expect(getStartedButton).toBeVisible();
  await getStartedButton.click();
  await expect(page).toHaveURL('https://playwright.dev/docs/intro');
  await expect(searchbutton).toBeVisible();
  await searchbutton.click();
  await expect(searchbox).toBeVisible;
  await searchbox.fill('Locators');
  await expect(searchbox).toHaveValue('Locators');
  await locator.click();
  
  

});