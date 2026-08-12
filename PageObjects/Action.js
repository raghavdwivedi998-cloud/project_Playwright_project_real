exports.Actions = class Actions {

    constructor(page) {
        this.page = page;
    }

    async clickElement(locator) {
        await locator.click();
    }

    async fillInput(locator, value) {
        await locator.fill(value);
    }

    async getText(locator) {
        return await locator.textContent();
    }

    async getInputValue(locator) {
        return await locator.inputValue();
    }
    async selectOption(locator, value) {
        await locator.selectOption(value);
    }
}