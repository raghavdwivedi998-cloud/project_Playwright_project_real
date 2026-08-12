//import { test, expect } from '@playwright/test';
import { RegistrationPage } from '../pageObjects/RegistrationPage';
import { EntryPage } from '../pageObjects/EntryPage';
import { HomePage } from '../pageObjects/HomePage';
import { AccountPage } from '../pageObjects/AccountPage';
import { Actions } from '../pageObjects/Action';
import data from '../Utils/registerData.json';
import { customTest as test,expect } from '../Fixtures/testfixtures';

for (const userData of data) {
  test(`Data Driven User Registration ${userData.Username}`, async ({ page }) => {

    const entryPage = new EntryPage(page);
    const homePage = new HomePage(page);
    const registrationPage = new RegistrationPage(page);
    const accountPage = new AccountPage(page);
    const actions = new Actions(page);

    await entryPage.gotoURL('https://medimention.com/');

    await actions.clickElement(entryPage.browseButton);
    await page.waitForTimeout(1000);

    await actions.clickElement(homePage.joinUsBtn);
    await page.waitForTimeout(1000);

    await actions.selectOption(
      registrationPage.dropGrp,
      userData.Role
    );

    await actions.fillInput(
      registrationPage.BussName,
      userData.BussName
    );
    await page.waitForTimeout(1000);

    await actions.fillInput(
      registrationPage.Username,
      userData.Username
    );
    await page.waitForTimeout(1000);

    await actions.fillInput(
      registrationPage.UserEmail,
      userData.UserEmail
    );
    await page.waitForTimeout(1000);

    await actions.fillInput(
      registrationPage.UserPass,
      userData.UserPass
    );
    await page.waitForTimeout(1000);

    await actions.fillInput(
      registrationPage.confPass,
      userData.UserPass
    );
    await page.waitForTimeout(1000);

    await actions.clickElement(registrationPage.agreeTick);
    await page.waitForTimeout(1000);

    await actions.clickElement(registrationPage.registerBtn);
    await page.waitForTimeout(4000);

    const accountHeading = await actions.getText(accountPage.accHeading);
    const roleName = await actions.getInputValue(accountPage.roleName);
    const profileName = await actions.getText(accountPage.profileName);


    await expect(accountHeading).toContain(userData.BussName);
    await expect(roleName).toContain(userData.BussName);
    await expect(profileName).toContain(userData.Username);

  });
}

test.only('User Registration with Fixture', async ({ page, testData }) => {
    const entryPage = new EntryPage(page);
    const homePage = new HomePage(page);
    const registrationPage = new RegistrationPage(page);
    const accountPage = new AccountPage(page);
    const actions = new Actions(page);

    await entryPage.gotoURL('https://medimention.com/'); // Replace with the actual URL

await actions.clickElement(entryPage.browseButton);
await page.waitForTimeout(1000);

await actions.clickElement(homePage.joinUsBtn);
await page.waitForTimeout(1000);

await actions.selectOption(registrationPage.dropGrp, testData.UserRole);
await page.waitForTimeout(1000);
await actions.fillInput(registrationPage.BussName, testData.BusName);
await page.waitForTimeout(1000);
await actions.fillInput(registrationPage.Username, testData.UserName);
await page.waitForTimeout(1000);
await actions.fillInput(registrationPage.UserEmail, testData.Email);
await page.waitForTimeout(1000);
await actions.fillInput(registrationPage.UserPass, testData.Password);
await page.waitForTimeout(1000);
await actions.fillInput(registrationPage.confPass, testData.Password);

await actions.clickElement(registrationPage.agreeTick);
await actions.clickElement(registrationPage.registerBtn);

await page.waitForTimeout(4000);

const accountHeading = await actions.getText(accountPage.accHeading);
const roleName = await actions.getInputValue(accountPage.roleName);
const profileName = await actions.getText(accountPage.profileName);

await expect(accountHeading).toContain(testData.BusName);
await expect(roleName).toContain(testData.BusName);
await expect(profileName).toContain(testData.UserName);
});



