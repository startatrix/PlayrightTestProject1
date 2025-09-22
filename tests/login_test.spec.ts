
import { test, expect } from '@playwright/test';
//https://www.youtube.com/watch?v=KSzmCo9xxVs&list=PLhW3qG5bs-L9sJKoT1LC5grGT77sfW0Z8&index=8
//npx playwright test ./tests/login_test.spec.ts --project=chromium --headed
test('Test login', async ({ page }) => {


    await page.pause();
    await page.goto('https://admin-demo.nopcommerce.com/login');
    await page.getByRole('textbox', { name: 'Email:' }).click();
    await page.getByRole('textbox', { name: 'Email:' }).press('ControlOrMeta+a');
    await page.getByRole('textbox', { name: 'Email:' }).fill('admin@yourstore.com');
    await page.getByRole('textbox', { name: 'Password:' }).click();
    await page.getByRole('textbox', { name: 'Password:' }).press('ControlOrMeta+a');
    await page.getByRole('textbox', { name: 'Password:' }).fill('admin');
    await page.getByRole('button', { name: 'Log in' }).click();

    await page.getByRole('link', { name: 'Logout' }).click();

    await page.close();

});