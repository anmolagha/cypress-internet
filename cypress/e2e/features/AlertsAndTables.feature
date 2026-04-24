Feature: JavaScript Alerts and Sortable Data Tables

  # ─────────────────────────────────────────────────────────────────────────────
  # TC-IH-008: Trigger JS Alert, accept it and verify result text
  # Screen flow: Alerts Page > Trigger Alert > Accept > Verify Result
  # ─────────────────────────────────────────────────────────────────────────────
  @TC-IH-008 @Smoke @CICD
  Scenario: User triggers a JS Alert, accepts it and result text is updated
    Given I am on the JavaScript alerts page
    When I trigger a JS alert and accept it
    Then the result should contain "You successfully clicked an alert"

  # ─────────────────────────────────────────────────────────────────────────────
  # TC-IH-009: Trigger JS Confirm, accept it and verify result text
  # Screen flow: Alerts Page > Trigger Confirm > Accept > Verify Result
  # ─────────────────────────────────────────────────────────────────────────────
  @TC-IH-009 @Smoke @CICD
  Scenario: User triggers a JS Confirm dialog and accepts it
    Given I am on the JavaScript alerts page
    When I trigger a JS confirm and accept it
    Then the result should contain "You clicked: Ok"

  # ─────────────────────────────────────────────────────────────────────────────
  # TC-IH-010: Trigger JS Confirm, dismiss it and verify result text
  # Screen flow: Alerts Page > Trigger Confirm > Dismiss > Verify Result
  # ─────────────────────────────────────────────────────────────────────────────
  @TC-IH-010 @Regression @CICD
  Scenario: User triggers a JS Confirm dialog and dismisses it
    Given I am on the JavaScript alerts page
    When I trigger a JS confirm and dismiss it
    Then the result should contain "You clicked: Cancel"

  # ─────────────────────────────────────────────────────────────────────────────
  # TC-IH-011: Verify data tables display rows and correct cell data
  # Screen flow: Tables Page > View Table > Verify Data
  # ─────────────────────────────────────────────────────────────────────────────
  @TC-IH-011 @Smoke @CICD
  Scenario: Data tables page displays rows with correct data
    Given I am on the data tables page
    Then the table should display data rows
    And row 1 column 1 should contain "Smith"

  # ─────────────────────────────────────────────────────────────────────────────
  # TC-IH-012: Sort data table by last name and verify alphabetical order
  # Screen flow: Tables Page > Click Last Name Header > Verify Sorted Order
  # ─────────────────────────────────────────────────────────────────────────────
  @TC-IH-012 @Regression @CICD
  Scenario: User sorts the data table by last name and data is in alphabetical order
    Given I am on the data tables page
    When I sort the table by last name
    Then the last name column should be sorted alphabetically
