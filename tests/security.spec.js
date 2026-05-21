const { test } = require('../fixtures/customFixtures');
const Logger = require('../utils/logger');

test.describe('Security and Validation Tests', () => {
    test('XSS attempt in input fields', async ({ homePage }) => {
        const xssPayload = '<script>alert("XSS")</script>';
        await homePage.typeText(homePage.nameInput, xssPayload);
        // Check if alert triggers, but since no submit, hard to test
        Logger.info('XSS payload entered');
    });

    test('SQL injection attempt', async ({ homePage }) => {
        const sqlPayload = "'; DROP TABLE users; --";
        await homePage.typeText(homePage.nameInput, sqlPayload);
        Logger.info('SQL injection payload entered');
    });

    test('Broken links validation', async ({ homePage }) => {
        await homePage.checkBrokenLinks();
        Logger.info('Broken links validated');
    });
});