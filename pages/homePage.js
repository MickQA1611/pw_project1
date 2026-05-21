const BasePage = require('./basePage');

class HomePage extends BasePage {
    constructor(page) {
        super(page);
        this.nameInput = '#name';
        this.emailInput = '#email';
        this.phoneInput = '#phone';
        this.addressTextarea = '#textarea';
        this.maleRadio = 'input[value="male"]';
        this.femaleRadio = 'input[value="female"]';
        this.daysCheckboxes = 'input[type="checkbox"][name="day"]';
        this.countryDropdown = '#country';
        this.colorsListbox = '#colors';
        this.sortedList = '#animals';
        this.datePicker1 = '#datepicker';
        this.datePicker2 = '#txtDate';
        this.startDate = '#start-date';
        this.endDate = '#end-date';
        this.submitDateRange = 'input[value="Submit"]';
        this.uploadSingle = '#singleFileInput';
        this.uploadSingleBtn = 'button:has-text("Upload Single File")';
        this.uploadMultiple = '#multipleFilesInput';
        this.uploadMultipleBtn = 'button:has-text("Upload Multiple Files")';
        this.simpleAlertBtn = 'button:has-text("Simple Alert")';
        this.confirmationAlertBtn = 'button:has-text("Confirmation Alert")';
        this.promptAlertBtn = 'button:has-text("Prompt Alert")';
        this.newTabBtn = 'button:has-text("New Tab")';
        this.popupBtn = 'button:has-text("Popup Windows")';
        this.hoverBtn = 'button:has-text("Point Me")';
        this.doubleClickBtn = 'button:has-text("Copy Text")';
        this.field1 = '#field1';
        this.field2 = '#field2';
        this.dragElement = '#draggable';
        this.dropElement = '#droppable';
        this.slider = '.ui-slider-handle';
        this.priceRange = '#amount';
        this.scrollingDropdown = '#comboBox';
        this.brokenLinks = 'a[href*="deadlinkcity"]';
    }

    async fillForm(name, email, phone, address) {
        await this.typeText(this.nameInput, name);
        await this.typeText(this.emailInput, email);
        await this.typeText(this.phoneInput, phone);
        await this.typeText(this.addressTextarea, address);
    }

    async selectGender(gender) {
        if (gender === 'male') {
            await this.clickElement(this.maleRadio);
        } else {
            await this.clickElement(this.femaleRadio);
        }
    }

    async selectDays(days) {
        for (const day of days) {
            await this.page.check(`#${day}`);
        }
    }

    async selectCountry(country) {
        await this.page.selectOption(this.countryDropdown, country);
    }

    async selectColors(colors) {
        for (const color of colors) {
            await this.page.selectOption(this.colorsListbox, color);
        }
    }

    async selectSortedList(animal) {
        await this.page.selectOption(this.sortedList, animal);
    }

    async setDatePicker1(date) {
        await this.typeText(this.datePicker1, date);
    }

    async setDatePicker2(date) {
        await this.typeText(this.datePicker2, date);
    }

    async setDateRange(start, end) {
        await this.typeText(this.startDate, start);
        await this.typeText(this.endDate, end);
        await this.clickElement(this.submitDateRange);
    }

    async uploadSingleFile(filePath) {
        await this.page.setInputFiles(this.uploadSingle, filePath);
        await this.clickElement(this.uploadSingleBtn);
    }

    async uploadMultipleFiles(filePaths) {
        await this.page.setInputFiles(this.uploadMultiple, filePaths);
        await this.clickElement(this.uploadMultipleBtn);
    }

    async triggerSimpleAlert() {
        await this.clickElement(this.simpleAlertBtn);
    }

    async triggerConfirmationAlert() {
        await this.clickElement(this.confirmationAlertBtn);
    }

    async triggerPromptAlert(text) {
        await this.clickElement(this.promptAlertBtn);
        // Handle prompt in test
    }

    async openNewTab() {
        const [newPage] = await Promise.all([
            this.page.context().waitForEvent('page'),
            this.clickElement(this.newTabBtn)
        ]);
        return newPage;
    }

    async openPopup() {
        const [popup] = await Promise.all([
            this.page.context().waitForEvent('page'),
            this.clickElement(this.popupBtn)
        ]);
        return popup;
    }

    async hoverOverButton() {
        await this.page.hover(this.hoverBtn);
    }

    async doubleClickButton() {
        await this.page.dblclick(this.doubleClickBtn);
    }

    async dragAndDrop() {
        await this.page.dragAndDrop(this.dragElement, this.dropElement);
    }

    async adjustSlider(value) {
        // Adjust slider logic
        await this.page.locator(this.slider).click();
        // For simplicity, assume setting value
    }

    async selectScrollingDropdown(option) {
        await this.page.fill(this.scrollingDropdown, option);
        await this.page.keyboard.press('Enter');
    }

    async checkBrokenLinks() {
        const links = await this.page.locator(this.brokenLinks);
        const count = await links.count();
        for (let i = 0; i < count; i++) {
            const href = await links.nth(i).getAttribute('href');
            const response = await this.page.request.get(href);
            if (response.status() >= 400) {
                console.log(`Broken link: ${href}`);
            }
        }
    }
}

module.exports = HomePage;