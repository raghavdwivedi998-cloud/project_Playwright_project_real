exports.HomePage = class HomePage {
    constructor(page) {
        this.page = page;
        this.joinUsBtn = page.getByRole('link', { name: 'Join Us' });
        this.loginBtn = page.getByRole('link', { name: 'Login' });
    }

   /* async signUp() {
        await this.joinUsBtn.click();
    }

    async clickLoginButton() {
        await this.loginBtn.click();
    }*/
}