exports.AccountPage = class AccountPage {
    constructor(page) {
        this.page = page;
        this.accHeading = page.locator('.navbar-brand>small');
        this.roleName = page.locator('#DetailName');
        this.profileName = page.locator('.green span.user-info');
    }

   /* async getAccountHeading() {
        return await this.accHeading.textContent();
    }

    async getRoleName() {
        return await this.roleName.inputValue();
    }

    async getProfileName() {
        return await this.profileName.textContent();
    }*/
}