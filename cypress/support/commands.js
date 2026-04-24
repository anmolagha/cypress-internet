// commands.js - Global Cypress custom commands and configuration
// Mirrors the Helper utility pattern from the Selenium/Playwright suites

Cypress.Commands.add('navigateTo', (path) => {
    cy.visit(path);
    cy.log('Navigated to: ' + path);
});

// Block Optimizely tracking on every test - prevents page load timeout on upload page
Cypress.on('before:browser:launch', (browser, launchOptions) => {
    return launchOptions;
});

beforeEach(() => {
    cy.intercept('GET', '**/optimizely.com/**', { statusCode: 200, body: '' }).as('blockOptimizely');
});

Cypress.Commands.add('assertPageHeading', (expectedText) => {
    cy.get('h1, h2, h3, h4').first().should('contain.text', expectedText);
    cy.log('Assertion passed: page heading contains [' + expectedText + ']');
});

Cypress.Commands.add('assertCurrentUrlContains', (fragment) => {
    cy.url().should('include', fragment);
    cy.log('Assertion passed: URL contains [' + fragment + ']');
});
