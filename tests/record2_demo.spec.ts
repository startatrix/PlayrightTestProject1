import test from "@playwright/test";

const { chromium } = require('playwright');

test('test', async () => {
  const browser = await chromium.launch({
    headless: false
  });
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto('https://www.paypal.com/au/home');
  const page1 = await context.newPage();
  await page1.goto('chrome-error://chromewebdata/');
  await page1.close();
  await page.close();

  // ---------------------
  await context.close();
  await browser.close();
});