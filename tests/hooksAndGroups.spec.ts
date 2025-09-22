import { test, expect } from '@playwright/test';
import { describe } from 'node:test';
//
//https://www.youtube.com/watch?v=S3NVJo0ySwE&list=PLhW3qG5bs-L9sJKoT1LC5grGT77sfW0Z8&index=11
//
//npx playwright test ./tests/hooksAndGroups.spec.ts --project=chromium --headed


//this groups the tests
test.describe('All my Tests', () => {





    test.beforeEach(async ({ page }) => {

        await page.goto('https://www.saucedemo.com/');

        await page.locator('[data-test="username"]').fill('standard_user');
        await page.locator('[data-test="password"]').fill('secret_sauce');
        await page.locator('[data-test="login-button"]').click();
        await page.waitForURL('https://www.saucedemo.com/inventory.html');
    });

    test.afterEach(async ({ page }) => {
        await page.close();
    });

    //.only runs only this test
    test('homepage', async ({ page }) => {


        await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
        await expect(page.locator('[data-test="remove-sauce-labs-backpack"]')).toBeVisible();

        await page.getByText('$9.99Add to cart').click();
        await page.locator('[data-test="item-1-title-link"]').click();

        await page.locator('[data-test="add-to-cart"]').click();

    });

    test('Logout', async ({ page }) => {



        await page.getByRole('button', { name: 'Open Menu' }).click();
        await page.locator('[data-test="logout-sidebar-link"]').click();
        await page.waitForURL('https://www.saucedemo.com/');


    });

});