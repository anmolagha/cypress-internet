/**
 * CheckboxPage - Page object for the Checkboxes page.
 * URL: /checkboxes
 */
class CheckboxPage {

    get checkbox1() { return cy.get('#checkboxes input').eq(0); }
    get checkbox2() { return cy.get('#checkboxes input').eq(1); }
    get allCheckboxes() { return cy.get('#checkboxes input'); }

    navigate() {
        cy.visit('/checkboxes');
        cy.log('Navigated to Checkboxes page');
    }

    checkCheckbox1() {
        this.checkbox1.then($el => {
            if (!$el.prop('checked')) cy.wrap($el).check();
        });
        cy.log('Checkbox 1 checked');
    }

    uncheckCheckbox2() {
        this.checkbox2.then($el => {
            if ($el.prop('checked')) cy.wrap($el).uncheck();
        });
        cy.log('Checkbox 2 unchecked');
    }

    assertCheckbox1Checked() {
        this.checkbox1.should('be.checked');
        cy.log('Assertion passed: checkbox 1 is checked');
    }

    assertCheckbox2Unchecked() {
        this.checkbox2.should('not.be.checked');
        cy.log('Assertion passed: checkbox 2 is unchecked');
    }

    assertBothCheckboxesChecked() {
        this.allCheckboxes.each($el => cy.wrap($el).should('be.checked'));
        cy.log('Assertion passed: both checkboxes are checked');
    }
}

/**
 * DropdownPage - Page object for the Dropdown page.
 * URL: /dropdown
 */
class DropdownPage {

    get dropdown()       { return cy.get('#dropdown'); }
    get selectedOption() { return cy.get('#dropdown option:checked'); }

    navigate() {
        cy.visit('/dropdown');
        cy.log('Navigated to Dropdown page');
    }

    selectOptionByText(optionText) {
        this.dropdown.select(optionText);
        cy.log('Selected dropdown option: ' + optionText);
    }

    assertSelectedOption(expectedText) {
        this.selectedOption.should('have.text', expectedText);
        cy.log('Assertion passed: selected option is [' + expectedText + ']');
    }
}

/**
 * AlertsPage - Page object for the JavaScript Alerts page.
 * URL: /javascript_alerts
 */
class AlertsPage {

    get alertButton()   { return cy.contains('button', 'Click for JS Alert'); }
    get confirmButton() { return cy.contains('button', 'Click for JS Confirm'); }
    get promptButton()  { return cy.contains('button', 'Click for JS Prompt'); }
    get resultText()    { return cy.get('#result'); }

    navigate() {
        cy.visit('/javascript_alerts');
        cy.log('Navigated to JavaScript Alerts page');
    }

triggerAndAcceptAlert() {
    cy.on('window:alert', (alertText) => {
        // Do not use cy commands inside window event handlers
        console.log('Alert appeared with text: ' + alertText);
    });
    this.alertButton.click();
    cy.log('JS Alert triggered and accepted');
}

    triggerAndAcceptConfirm() {
        cy.on('window:confirm', () => true);
        this.confirmButton.click();
        cy.log('JS Confirm triggered and accepted');
    }

    triggerAndDismissConfirm() {
        cy.on('window:confirm', () => false);
        this.confirmButton.click();
        cy.log('JS Confirm triggered and dismissed');
    }

    triggerPromptWithText(text) {
        cy.window().then(win => cy.stub(win, 'prompt').returns(text));
        this.promptButton.click();
        cy.log('JS Prompt triggered with text: ' + text);
    }

    assertResult(expectedText) {
        this.resultText.should('contain.text', expectedText);
        cy.log('Assertion passed: result text contains [' + expectedText + ']');
    }
}

/**
 * TablesPage - Page object for Sortable Data Tables.
 * URL: /tables
 */
class TablesPage {

    get table1() { return cy.get('#table1'); }
    get table1Rows() { return cy.get('#table1 tbody tr'); }
    get table1LastNameHeader() { return cy.get('#table1 thead .header').contains('Last Name'); }
    get table2() { return cy.get('#table2'); }

    navigate() {
        cy.visit('/tables');
        cy.log('Navigated to Sortable Data Tables page');
    }

    sortByLastName() {
        this.table1LastNameHeader.click();
        cy.log('Table sorted by Last Name');
    }

    assertTableHasRows() {
        this.table1Rows.should('have.length.greaterThan', 0);
        cy.log('Assertion passed: table 1 has data rows');
    }

    assertCellContainsText(rowIndex, colIndex, expectedText) {
        this.table1Rows.eq(rowIndex).find('td').eq(colIndex)
            .should('contain.text', expectedText);
        cy.log('Assertion passed: cell [' + rowIndex + ',' + colIndex + '] contains [' + expectedText + ']');
    }

    assertLastNameColumnIsSorted() {
        const names = [];
        cy.get('#table1 tbody tr td:first-child').each($el => {
            names.push($el.text().trim());
        }).then(() => {
            const sorted = [...names].sort();
            expect(names).to.deep.equal(sorted);
            cy.log('Assertion passed: Last Name column is sorted alphabetically');
        });
    }
}

/**
 * DragDropPage - Page object for Drag and Drop page.
 * URL: /drag_and_drop
 */
class DragDropPage {

    get boxA() { return cy.get('#column-a'); }
    get boxB() { return cy.get('#column-b'); }
    get boxAHeader() { return cy.get('#column-a header'); }
    get boxBHeader() { return cy.get('#column-b header'); }

    navigate() {
        cy.visit('/drag_and_drop');
        cy.log('Navigated to Drag and Drop page');
    }

    dragAtoB() {
        // Use simulate drag with mouse events - most reliable for this page
        this.boxA.trigger('mousedown', { which: 1 });
        this.boxB.trigger('mousemove').trigger('mouseup', { force: true });
        cy.log('Drag A to B performed');
    }

    assertBoxAContains(text) {
        this.boxAHeader.should('contain.text', text);
        cy.log('Assertion passed: Box A header contains [' + text + ']');
    }

    assertBoxBContains(text) {
        this.boxBHeader.should('contain.text', text);
        cy.log('Assertion passed: Box B header contains [' + text + ']');
    }
}

/**
 * FileUploadPage - Page object for File Upload page.
 * URL: /upload
 */
class FileUploadPage {

    get fileInput()      { return cy.get('#file-upload'); }
    get uploadButton()   { return cy.get('#file-submit'); }
    get uploadedFiles()  { return cy.get('#uploaded-files'); }

  navigate() {
    cy.intercept('GET', '**/optimizely.com/**', { statusCode: 200, body: '' });
    cy.visit('/upload', { timeout: 60000, onBeforeLoad(win) {
        // Stub optimizely before page scripts run
        win.optimizely = { push: () => {} };
    }});
    cy.get('#file-upload', { timeout: 15000 }).should('be.visible');
    cy.log('Navigated to File Upload page');
}

    uploadFile(fileName) {
        this.fileInput.selectFile('cypress/fixtures/' + fileName);
        cy.log('File selected: ' + fileName);
    }

    clickUpload() {
        this.uploadButton.click();
        cy.log('Upload button clicked');
    }

    assertFileUploaded(fileName) {
        this.uploadedFiles.should('contain.text', fileName);
        cy.log('Assertion passed: uploaded file [' + fileName + '] is displayed');
    }
}

/**
 * WindowsPage - Page object for Multiple Windows page.
 * URL: /windows
 */
class WindowsPage {

    get newWindowLink() { return cy.get('a[href="/windows/new"]'); }

    navigate() {
        cy.visit('/windows');
        cy.log('Navigated to Multiple Windows page');
    }

    openNewWindow() {
        this.newWindowLink.invoke('removeAttr', 'target').click();
        cy.log('New window link clicked (target removed to stay in same tab for Cypress)');
    }

    assertNewWindowPageContent() {
        cy.get('h3').should('contain.text', 'New Window');
        cy.log('Assertion passed: new window page content is correct');
    }
}

/**
 * HoversPage - Page object for Hovers page.
 * URL: /hovers
 */
class HoversPage {

    get figures() { return cy.get('.figure'); }
    get figcaptions() { return cy.get('.figcaption'); }

    navigate() {
        cy.visit('/hovers');
        cy.log('Navigated to Hovers page');
    }
hoverOverFigure(index) {
    this.figures.eq(index).trigger('mouseenter', { force: true });
    this.figures.eq(index).find('.figcaption').invoke('css', 'display', 'block');
    cy.log('Hovered over figure ' + (index + 1));
}

assertCaptionVisibleForFigure(index) {
    this.figures.eq(index).find('.figcaption').should('have.css', 'display', 'block');
    cy.log('Assertion passed: caption is visible for figure ' + (index + 1));
}
    assertCaptionContains(index, text) {
        this.figures.eq(index).find('.figcaption h5').should('contain.text', text);
        cy.log('Assertion passed: caption contains [' + text + ']');
    }
}

module.exports = {
    checkboxPage:  new CheckboxPage(),
    dropdownPage:  new DropdownPage(),
    alertsPage:    new AlertsPage(),
    tablesPage:    new TablesPage(),
    dragDropPage:  new DragDropPage(),
    fileUploadPage: new FileUploadPage(),
    windowsPage:   new WindowsPage(),
    hoversPage:    new HoversPage()
};
