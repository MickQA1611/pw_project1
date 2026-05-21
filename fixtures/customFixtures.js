const { test: base } = require('@playwright/test');
const HomePage = require('../pages/homePage');
const Logger = require('../utils/logger');

const test = base.extend({
    homePage: async ({ page }, use) => {
        const homePage = new HomePage(page);
        await homePage.navigate('https://testautomationpractice.blogspot.com/');
        Logger.info('Navigated to home page');
        await use(homePage);
    },

    authenticatedPage: async ({ page }, use) => {
        // Since no login, just use page
        await use(page);
    },

    testData: async ({}, use) => {
        const TestDataFactory = require('../utils/testDataFactory');
        await use(TestDataFactory);
    }
});

module.exports = { test };