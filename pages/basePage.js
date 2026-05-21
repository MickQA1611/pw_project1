const SelfHealingLocator = require('../utils/selfHealingLocator');

class BasePage {
    constructor(page) {
        this.page = page;
        this.locatorHelper = new SelfHealingLocator(page);
    }

    async navigate(url) {
        await this.page.goto(url);
    }

    async waitForElement(selector, timeout = 10000) {
        await this.page.waitForSelector(selector, { timeout });
    }

    async clickElement(selector, fallbacks = []) {
        const element = await this.locatorHelper.findElement(selector, fallbacks);
        await element.click();
    }

    async typeText(selector, text, fallbacks = []) {
        const element = await this.locatorHelper.findElement(selector, fallbacks);
        await element.fill(text);
    }

    async getText(selector, fallbacks = []) {
        const element = await this.locatorHelper.findElement(selector, fallbacks);
        return await element.textContent();
    }

    async isElementVisible(selector, fallbacks = []) {
        const element = await this.locatorHelper.findElement(selector, fallbacks);
        return await element.isVisible();
    }

    async waitForTimeout(ms) {
        await this.page.waitForTimeout(ms);
    }

    async handleAlert(action = 'accept') {
        this.page.on('dialog', async dialog => {
            if (action === 'accept') {
                await dialog.accept();
            } else if (action === 'dismiss') {
                await dialog.dismiss();
            } else if (action === 'prompt') {
                await dialog.accept(action);
            }
        });
    }

    async scrollToElement(selector) {
        await this.page.locator(selector).scrollIntoViewIfNeeded();
    }

    async takeScreenshot(name) {
        await this.page.screenshot({ path: `screenshots/${name}.png` });
    }
}

module.exports = BasePage;