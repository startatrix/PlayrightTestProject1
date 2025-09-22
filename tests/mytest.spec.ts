
import {test, expect} from '@playwright/test';

//test('My first Test', async ({page}) => {

//     await page.goto('https://www.google.com');
//     await page.waitForTimeout(10000);
//     await page.locator('textarea[name="q"]').fill('Playwright');
  
//     await page.keyboard.press('Enter');
//      await page.waitForTimeout(10000);
//     //const result = await page.locator('h3').allTextContents();

//     //expect(result.length).toBeGreaterThan(0);
//     // Wait for the reCAPTCHA iframe to appear
// //const frame = page.frameLocator('iframe[src*="recaptcha"]');

// // Click the checkbox inside the iframe
// //await frame.locator('#recaptcha-anchor').click();

//     const text = await page.locator('#search').textContent();
// expect(text?.trim().length).toBeGreaterThan(0);
//});

test('Seek Search', async ({page}) => {

    await page.goto('https://www.seek.com.au');
    await page.waitForTimeout(10000);
    await page.locator('input[name="keywords"]').fill('Angular');
  
    await page.keyboard.press('Enter');
     await page.waitForTimeout(10000);
    //const result = await page.locator('h3').allTextContents();

    //expect(result.length).toBeGreaterThan(0);
    // Wait for the reCAPTCHA iframe to appear
//const frame = page.frameLocator('iframe[src*="recaptcha"]');

// Click the checkbox inside the iframe
//await frame.locator('#recaptcha-anchor').click();

    const text = await page.locator('section[name="sticky-save-search-desktop"]').textContent();
expect(text?.trim().length).toBeGreaterThan(0);
});

