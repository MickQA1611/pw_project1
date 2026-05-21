const { test } = require('../fixtures/customFixtures');
const Logger = require('../utils/logger');

test.describe('Regression Tests', () => {
    test('Fill form with valid data', async ({ homePage, testData }) => {
        const data = testData.getValidUserData();
        await homePage.fillForm(data.name, data.email, data.phone, data.address);
        await homePage.selectGender('male');
        await homePage.selectDays(['monday', 'friday']);
        await homePage.selectCountry('India');
        Logger.info('Form filled successfully');
    });

    test('Handle alerts', async ({ homePage }) => {
        await homePage.handleAlert('accept');
        await homePage.triggerSimpleAlert();
        Logger.info('Alert handled');
    });

    test('Drag and drop', async ({ homePage }) => {
        await homePage.dragAndDrop();
        Logger.info('Drag and drop performed');
    });

    test('Check broken links', async ({ homePage }) => {
        await homePage.checkBrokenLinks();
        Logger.info('Broken links checked');
    });
});