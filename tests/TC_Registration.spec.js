import { test, expect } from '@playwright/test';
import { RegistrationPage } from '../pageObjects/RegistrationPage';
import { EntryPage } from '../pageObjects/EntryPage';
import { HomePage } from '../pageObjects/HomePage';
import { AccountPage } from '../PageObjects/AccountPage';
import { Actions } from '../pageObjects/Action';

test.skip('User Registration Test', async ({page}) => {

    const entryPage = new EntryPage(page);
    const homePage = new HomePage(page);
    const registrationPage = new RegistrationPage(page);
    const accountPage = new AccountPage(page);
    const testUsername = `test${Date.now()}`;

    await entryPage.gotoURL('https://medimention.com/'); // Replace with the actual URL
    await page.waitForTimeout(2000);
    await entryPage.clickBrowseButton();
    await page.waitForTimeout(2000);
    await homePage.signUp();
    await page.waitForTimeout(2000);

    await registrationPage.registerUser('Blood Bank', 'Test Business', testUsername, `myAssumptions${Date.now()}@mail.com`, 'Test@1234', 'Test@1234');
    await page.waitForTimeout(4000);

const accountHeading = await accountPage.getAccountHeading();
const roleName = await accountPage.getRoleName();
const profileName = await accountPage.getProfileName();

await expect(accountHeading).toContain('Test Business');
await expect(roleName).toContain('Test Business');
await expect(profileName).toContain(testUsername);

await page.waitForTimeout(4000);
});

test('User Registration Test with Action test', async ({page}) => {
    const entryPage = new EntryPage(page);
    const homePage = new HomePage(page);
    const registrationPage = new RegistrationPage(page);
    const accountPage = new AccountPage(page);
    const actions = new Actions(page);
    const testUsername = `testuser${Date.now()}`;

await entryPage.gotoURL('https://medimention.com/');

await actions.clickElement(entryPage.browseButton);

await actions.clickElement(homePage.joinUsBtn);
await page.waitForTimeout(4000);
await actions.selectOption(registrationPage.dropGrp, 'Blood Bank');
await page.waitForTimeout(4000);
await actions.fillInput(registrationPage.BussName, 'Test Business');
await page.waitForTimeout(4000);
await actions.fillInput(registrationPage.Username, testUsername);
await page.waitForTimeout(4000);
await actions.fillInput(
    registrationPage.UserEmail,
    `myAssumptions${Date.now()}@example.com`
);
await page.waitForTimeout(1000);
await actions.fillInput(registrationPage.UserPass, 'password123');
await page.waitForTimeout(1000);
await actions.fillInput(registrationPage.confPass,'password123');
await page.waitForTimeout(1000);
await actions.clickElement(registrationPage.agreeTick);
await page.waitForTimeout(1000);
await actions.clickElement(registrationPage.registerBtn);
    
const accountHeading = await actions.getText(accountPage.accHeading);
const roleName = await actions.getInputValue(accountPage.roleName);
const profileName = await actions.getText(accountPage.profileName);

await expect(accountHeading).toContain('Test Business');
await expect(roleName).toContain('Test Business');
await expect(profileName).toContain(testUsername);

await page.waitForTimeout(1000);
});