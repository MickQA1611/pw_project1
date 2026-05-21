const { test } = require('../fixtures/customFixtures');

test.describe('Smoke Tests', () => {
    test('Page loads successfully', async ({ homePage }) => {
        await homePage.page.waitForLoadState();
        await homePage.page.locator('h1').waitFor();
    });

    test('Key elements are visible', async ({ homePage }) => {
        await homePage.isElementVisible(homePage.nameInput);
        await homePage.isElementVisible(homePage.emailInput);
        await homePage.isElementVisible(homePage.simpleAlertBtn);
    });
});