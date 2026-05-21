const { test } = require('../fixtures/customFixtures');
const Logger = require('../utils/logger');

test.describe('Boundary and Negative Tests', () => {
    test('Boundary data inputs', async ({ homePage, testData }) => {
        const data = testData.getBoundaryData();
        await homePage.fillForm(data.name, data.email, data.phone, data.address);
        Logger.info('Boundary data tested');
    });

    test('Empty form submission', async ({ homePage }) => {
        // No submit, but fill empty
        await homePage.fillForm('', '', '', '');
        Logger.info('Empty form tested');
    });

    test('Invalid email format', async ({ homePage }) => {
        await homePage.typeText(homePage.emailInput, 'invalid');
        Logger.info('Invalid email tested');
    });

    test('Long input values', async ({ homePage }) => {
        const longText = 'A'.repeat(1000);
        await homePage.typeText(homePage.nameInput, longText);
        Logger.info('Long input tested');
    });
});