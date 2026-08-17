// Learning Git with Playwright
const {test,expect} = require ('@playwright/test')

test('first test ' , async ({page})=>{

await page.goto('https://www.youtube.com/')
await expect(page).toHaveTitle('YouTube')

}) 