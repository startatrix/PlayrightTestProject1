import { test, expect, chromium } from '@playwright/test';
//check 
//https://www.youtube.com/watch?v=ETFS_RMt4go&list=PLhW3qG5bs-L9sJKoT1LC5grGT77sfW0Z8&index=10

test('Video test', async () => {

     const browser = await chromium.launch({
        slowMo: 500,
        headless : false,

     });
     const context  = await browser.newContext({
        recordVideo : {
            dir : 'video',
            size: {width:800, height : 400}
        }
     });
    const page = await context.newPage();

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

    await context.close();

});