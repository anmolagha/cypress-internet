const { Given, When, Then } = require('@badeball/cypress-cucumber-preprocessor');
const loginPage = require('../pages/LoginPage');

// ── Navigation ────────────────────────────────────────────────────────────────

Given('I am on the login page', () => {
    loginPage.navigate();
});

// ── Actions ───────────────────────────────────────────────────────────────────

When('I login with valid credentials', () => {
    loginPage.performValidLogin();
});

When('I login with invalid credentials', () => {
    loginPage.performInvalidLogin();
});

When('I click the logout button', () => {
    loginPage.performLogout();
});

// ── Assertions ────────────────────────────────────────────────────────────────

Then('I should be redirected to the secure area', () => {
    loginPage.assertOnSecureArea();
});

Then('I should see a successful login message', () => {
    loginPage.assertLoginSuccessful();
});

Then('I should see an invalid login message', () => {
    loginPage.assertLoginFailed();
});

Then('I should see a successful logout message', () => {
    loginPage.assertLogoutSuccessful();
});
