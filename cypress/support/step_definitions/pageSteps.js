const { Given, When, Then } = require('@badeball/cypress-cucumber-preprocessor');
const {
    checkboxPage,
    dropdownPage,
    alertsPage,
    tablesPage,
    dragDropPage,
    fileUploadPage,
    windowsPage,
    hoversPage
} = require('../pages/Pages');

// ── Checkboxes ────────────────────────────────────────────────────────────────

Given('I am on the checkboxes page', () => {
    checkboxPage.navigate();
});

When('I check checkbox 1', () => {
    checkboxPage.checkCheckbox1();
});

When('I uncheck checkbox 2', () => {
    checkboxPage.uncheckCheckbox2();
});

Then('checkbox 1 should be checked', () => {
    checkboxPage.assertCheckbox1Checked();
});

Then('checkbox 2 should be unchecked', () => {
    checkboxPage.assertCheckbox2Unchecked();
});

Then('both checkboxes should be checked', () => {
    checkboxPage.assertBothCheckboxesChecked();
});

// ── Dropdown ──────────────────────────────────────────────────────────────────

Given('I am on the dropdown page', () => {
    dropdownPage.navigate();
});

When('I select {string} from the dropdown', (option) => {
    dropdownPage.selectOptionByText(option);
});

Then('the selected option should be {string}', (expectedText) => {
    dropdownPage.assertSelectedOption(expectedText);
});

// ── Alerts ────────────────────────────────────────────────────────────────────

Given('I am on the JavaScript alerts page', () => {
    alertsPage.navigate();
});

When('I trigger a JS alert and accept it', () => {
    alertsPage.triggerAndAcceptAlert();
});

When('I trigger a JS confirm and accept it', () => {
    alertsPage.triggerAndAcceptConfirm();
});

When('I trigger a JS confirm and dismiss it', () => {
    alertsPage.triggerAndDismissConfirm();
});

When('I trigger a JS prompt with text {string}', (text) => {
    alertsPage.triggerPromptWithText(text);
});

Then('the result should contain {string}', (expectedText) => {
    alertsPage.assertResult(expectedText);
});

// ── Tables ────────────────────────────────────────────────────────────────────

Given('I am on the data tables page', () => {
    tablesPage.navigate();
});

When('I sort the table by last name', () => {
    tablesPage.sortByLastName();
});

Then('the table should display data rows', () => {
    tablesPage.assertTableHasRows();
});

Then('the last name column should be sorted alphabetically', () => {
    tablesPage.assertLastNameColumnIsSorted();
});

Then('row {int} column {int} should contain {string}', (row, col, text) => {
    tablesPage.assertCellContainsText(row - 1, col - 1, text);
});

// ── Drag and Drop ─────────────────────────────────────────────────────────────

Given('I am on the drag and drop page', () => {
    dragDropPage.navigate();
});

When('I drag box A to box B', () => {
    dragDropPage.dragAtoB();
});

Then('box A should contain {string}', (text) => {
    dragDropPage.assertBoxAContains(text);
});

Then('box B should contain {string}', (text) => {
    dragDropPage.assertBoxBContains(text);
});

// ── File Upload ───────────────────────────────────────────────────────────────

Given('I am on the file upload page', () => {
    fileUploadPage.navigate();
});

When('I upload the file {string}', (fileName) => {
    fileUploadPage.uploadFile(fileName);
    fileUploadPage.clickUpload();
});

Then('the uploaded file {string} should be displayed', (fileName) => {
    fileUploadPage.assertFileUploaded(fileName);
});

// ── Multiple Windows ──────────────────────────────────────────────────────────

Given('I am on the multiple windows page', () => {
    windowsPage.navigate();
});

When('I open the new window link', () => {
    windowsPage.openNewWindow();
});

Then('I should see the new window page content', () => {
    windowsPage.assertNewWindowPageContent();
});

// ── Hovers ────────────────────────────────────────────────────────────────────

Given('I am on the hovers page', () => {
    hoversPage.navigate();
});

When('I hover over figure {int}', (index) => {
    hoversPage.hoverOverFigure(index - 1);
});

Then('the caption for figure {int} should be visible', (index) => {
    hoversPage.assertCaptionVisibleForFigure(index - 1);
});

Then('the caption for figure {int} should contain {string}', (index, text) => {
    hoversPage.assertCaptionContains(index - 1, text);
});
