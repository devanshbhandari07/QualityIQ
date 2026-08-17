import { test, expect } from '@playwright/test';

test('Samsung Shop', async ({ page }) => {
 
  await page.goto('https://www.google.com/');
  await page.getByRole('button', { name: 'Accept all' }).click();
  await page.getByRole('combobox', { name: 'Search' }).click();
  await page.getByRole('combobox', { name: 'Search' }).fill('samsung shop');
  await page.getByRole('link', { name: 'Samsung UK | Mobile | Home' }).click();
  await page.getByRole('button', { name: 'Accept All' }).click();
  await page.getByRole('link', { name: 'Pre-order', description: 'Galaxy Z Fold8' }).click();
  await page.locator('li:nth-child(2) > .hubble-pd-radio > .hubble-pd-radio__label > .s-box > .s-box-inner').click();
  await page.locator('li:nth-child(3) > .hubble-pd-radio > .hubble-pd-radio__label > .s-box > .s-box-inner').click();
  await page.locator('li:nth-child(2) > .hubble-pd-radio > .hubble-pd-radio__label > .s-box > .s-box-inner').click();
  await page.locator('li:nth-child(2) > .hubble-pd-radio > .hubble-pd-radio__label > .s-box > .s-box-inner').click();
  await page.locator('.hubble-product__options-list.js-basic > .hubble-pd-radio > .hubble-pd-radio__label > .s-box > .s-box-inner').first().click();
  await page.getByRole('button', { name: 'Pre-orderPre-order add ons' }).click();
  await page.getByRole('button', { name: 'No, thanks' }).click();
  await page.getByRole('button', { name: 'Pre-orderPre-order add ons' }).click();
  await page.getByText('No Protection for my Galaxy').click();
  await page.getByRole('button', { name: 'Pre-orderPre-order add ons' }).click();
  await page.getByRole('link', { name: 'Continue' }).click();
  await page.close();

  // ---------------------
  await context.close();
  await browser.close();
})