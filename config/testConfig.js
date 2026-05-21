module.exports = {
    baseURL: 'https://testautomationpractice.blogspot.com/',
    timeout: 30000,
    retries: 2,
    screenshotOnFailure: true,
    videoOnFailure: true,
    browser: 'chromium', // or 'firefox', 'webkit'
    headless: false,
    slowMo: 1000 // for debugging
};