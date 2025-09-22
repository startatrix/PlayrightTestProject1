import { test, expect } from '@playwright/test';
// https://www.youtube.com/watch?v=9dSRZ-oswlM&list=PLhW3qG5bs-L9sJKoT1LC5grGT77sfW0Z8&index=12
// npx playwright test ./tests/annotationsAndTags.spec.ts --project chromium --headed

// run test that has smoke 
//  npx playwright test ./tests/annotationsAndTags.spec.ts --project chromium --headed  --gtep "@smoke"

//  to run test which don't have @smoke
// npx playwright test ./tests/annotationsAndTags.spec.ts --project chromium --headed  --grep-invert "@smoke"
test.skip('Skip test', ({ page })=> {
    
});

// will mark test as failure
// will show error if the test does not fail
test('not yet ready', async ({ page }) => {
   test.fail();
 });

// 06:39 test will be aborted
test.fixme('test to be fixed', async ({ page }) => {
 });

// 07:36 marks the test as slow and triples the test timeout
test('slow test', async ({ page }) => {
   test.slow();
 });

//08:21 runs specific tests
test.only('focus this test', async ({ page }) => {
   // Run only focused tests in the entire project

   test.slow();
 });

 test('skip if firefox', async({page, browserName}) => {

    test.skip(browserName === 'firefox', 'Firefox not installed');
 });

// 10:28 Tags
// You can tag your tests with tags like
// @smoke
// @sanity
// @fast  @slow 
// and only run the tests that have the certain tag

test('Test full report @smoke', async ({ page }) => {
  
 });