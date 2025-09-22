import { test, expect } from '@playwright/test';

test('Assertion Demo', async ({ page }) => {

    await page.goto('https://kitchen.applitools.com')
    
    //Asertions
    //Check element iss present
  

    await expect(  page.getByRole('heading', { name: 'The Kitchen' })).toHaveCount(1);

    if(await page.$('text=The Kitchen') )  ///--- this will return true or false
    {
        await page.locator('text=The Kitchen').click();
    }
    

    //check element  visible
    await  expect( page.locator('text=The Kitchen')).toBeVisible();
    //await  expect.soft( page.locator('text=The Kitchen')).toBeHidden(); // this test will fail but with .soft the test will continue

    //check enabled 
    await  expect( page.locator('text=The Kitchen')).toBeEnabled();
    //await  expect.soft( page.locator('text=The Kitchen')).toBeDisabled(); // this test will fail but with .soft the test will continue

    //check text
    await  expect( page.locator('text=The Kitchen')).toHaveText('The Kitchen');
    //await  expect.soft( page.locator('text=The Kitchen')).not.toHaveText('The Kitchen');// this test will fail but with .soft the test will continue


    //check attribute value
    await  expect( page.locator('text=The Kitchen')).toHaveAttribute('class', /.*css-dpmy2a/);
    await  expect( page.locator('text=The Kitchen')).toHaveClass(/.*css-dpmy2a/);

    //page
    await  expect( page).toHaveURL(/.*kitchen.applitools.com/);
    await  expect( page).toHaveTitle(/.*Kitchen/);

    await page.pause();
    //Visual validations
    await  expect( page).toHaveScreenshot();
   
});