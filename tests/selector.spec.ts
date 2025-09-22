import { test, expect } from '@playwright/test';

//https://playwright.dev/docs/api/class-selectors 
//https://playwright.dev/docs/api/class-locator

test('Selector Demo', async ({ page }) => {

    await page.goto('https://www.saucedemo.com');
    
    //using any obect property
    await page.click('id=user-name');
    await page.locator('id=user-name').fill('Somethin');
    await page.locator('[id="user-name"]').fill('Else');
await page.pause();
    //using css selector
    //await page.locator('#login-button').click();
//await page.locator("Login").click();
    //using XPath
    await page.locator('xpath=//input[@name="password"]').fill('abc');
    await page.locator('//input[@name="password"]').fill('gdgd');

    //using text
       await page.locator('text=LOGIN').click();
    await page.locator('[data-test="login-button"]').click();
     await page.locator('input:has-text("LOGIN")').click();
});