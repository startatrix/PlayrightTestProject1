import { test, expect } from '@playwright/test';

//https://www.youtube.com/watch?v=-F0eCZK_vxE&list=PLhW3qG5bs-L9sJKoT1LC5grGT77sfW0Z8&index=5
//to start recording  use this command   npx playwright codegen
//show help npx playwright codegen -h
//npx playwright test ./tests/record1_demo.spec.ts --project=chromium --headed


// record and save into file automaically
// npx playwright codegen --target javascript -o ./tests/record2_demo.spec.ts 
//npx playwright codegen --viewport-size=800,600
//npx playwright codegen --device="iPhone 11"
//npx playwright codegen --color-scheme=dark playwright.dev
//  view trace log by folow command  npx playwright show-trace ./test-results/record1_demo-test-chromium-retry1/trace.zip
test('test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="login-button12"]').click();
  await page.getByRole('button', { name: 'Open Menu' }).click();
  await page.locator('[data-test="logout-sidebar-link"]').click();
});

test.skip('Y', ()=> {
    
});