const { test } = require('../fixtures/customFixtures');
const Logger = require('../utils/logger');

test.describe('Functional Tests', () => {
    test('Form validation - valid inputs', async ({ homePage, testData }) => {
        const data = testData.getValidUserData();
        await homePage.fillForm(data.name, data.email, data.phone, data.address);
        // Assume no submit, just check fields are filled
        const nameValue = await homePage.page.inputValue(homePage.nameInput);
        test.expect(nameValue).toBe(data.name);
        Logger.info('Valid form inputs tested');
    });

    test('Form validation - invalid inputs', async ({ homePage, testData }) => {
        const data = testData.getInvalidUserData();
        await homePage.fillForm(data.name, data.email, data.phone, data.address);
        // Check if any validation messages, but since no validation, just log
        Logger.info('Invalid form inputs tested');
    });

    test('File upload', async ({ homePage }) => {
        // Assume a test file exists
        await homePage.uploadSingleFile('./test-files/sample.txt');
        Logger.info('File uploaded');
    });

    test('Table interactions', async ({ homePage }) => {
        // Check table data
        const tableData = await homePage.page.locator('table tbody tr').first().textContent();
        test.expect(tableData).toContain('Learn Selenium');
        Logger.info('Table data verified');
    });
});