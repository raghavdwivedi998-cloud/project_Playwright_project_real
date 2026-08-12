exports.RegistrationPage = class RegistrationPage {
    constructor(page) {
        this.page = page;
        this.dropGrp = page.locator('#UserRole');
        this.BussName = page.locator('#DetailName');
        this.Username = page.getByPlaceholder('Username');
        this.UserEmail = page.getByPlaceholder('Email');
        this.UserPass = page.locator('#UserPassword');
        this.confPass = page.locator('#UserPassword1');
        this.agreeTick = page.locator('[name="terms"]');
        this.registerBtn = page.locator("//button[@type='submit']");
        this.resetRegister = page.locator("//button[@type='reset']");
    }

   /* async registerUser(Role, BussName, Username, UserEmail, UserPass, confPass) {
        await this.dropGrp.selectOption(Role);
        await this.BussName.fill(BussName);
        await this.Username.fill(Username);
        await this.UserEmail.fill(UserEmail);
        await this.UserPass.fill(UserPass);
        await this.confPass.fill(confPass);
        await this.agreeTick.check();
        await this.registerBtn.click();
    }*/
}