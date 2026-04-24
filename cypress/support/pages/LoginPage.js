/**
 * LoginPage - Page object for Form Authentication page.
 * URL: /login
 * Mirrors the PF + Page class pattern from Selenium suite.
 * Locators defined as properties, actions as methods.
 */
class LoginPage {

    // ── Locators ──────────────────────────────────────────────────────────────

    get usernameInput()  { return cy.get('#username'); }
    get passwordInput()  { return cy.get('#password'); }
    get loginButton()    { return cy.get('button[type="submit"]'); }
    get flashMessage()   { return cy.get('#flash'); }
    get logoutButton()   { return cy.get('a[href="/logout"]'); }
    get pageHeading()    { return cy.get('h2'); }

    // ── Actions ───────────────────────────────────────────────────────────────

    navigate() {
        cy.visit('/login');
        cy.log('Navigated to Form Authentication page');
    }

    performLogin(username, password) {
        this.usernameInput.clear().type(username);
        this.passwordInput.clear().type(password);
        this.loginButton.click();
        cy.log('Login submitted for user: ' + username);
    }

    performValidLogin() {
        this.performLogin(
            Cypress.env('valid_username'),
            Cypress.env('valid_password')
        );
    }

    performInvalidLogin() {
        this.performLogin(
            Cypress.env('invalid_username'),
            Cypress.env('invalid_password')
        );
    }

    performLogout() {
        this.logoutButton.click();
        cy.log('Logout performed');
    }

    // ── Assertions ────────────────────────────────────────────────────────────

    assertLoginSuccessful() {
        this.flashMessage.should('be.visible').and('contain.text', 'You logged into a secure area!');
        cy.log('Assertion passed: successful login flash message displayed');
    }

    assertLoginFailed() {
        this.flashMessage.should('be.visible').and('contain.text', 'Your username is invalid!');
        cy.log('Assertion passed: invalid login flash message displayed');
    }

    assertLogoutSuccessful() {
        this.flashMessage.should('be.visible').and('contain.text', 'You logged out of the secure area!');
        cy.log('Assertion passed: logout flash message displayed');
    }

    assertOnSecureArea() {
        cy.url().should('include', '/secure');
        cy.get('h2').should('contain.text', 'Secure Area');
        cy.log('Assertion passed: user is on Secure Area page');
    }
}

module.exports = new LoginPage();
