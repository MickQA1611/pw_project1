class SelfHealingLocator {
    constructor(page) {
        this.page = page;
    }

    async findElement(primarySelector, fallbackSelectors = []) {
        try {
            await this.page.waitForSelector(primarySelector, { timeout: 5000 });
            return this.page.locator(primarySelector);
        } catch (e) {
            for (const selector of fallbackSelectors) {
                try {
                    await this.page.waitForSelector(selector, { timeout: 5000 });
                    console.warn(`Primary selector failed, using fallback: ${selector}`);
                    return this.page.locator(selector);
                } catch (e2) {
                    continue;
                }
            }
            throw new Error(`Element not found with any selector: ${primarySelector}`);
        }
    }
}

module.exports = SelfHealingLocator;