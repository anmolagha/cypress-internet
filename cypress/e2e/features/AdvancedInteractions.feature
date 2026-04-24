Feature: Advanced Interactions - File Upload, Windows and Drag and Drop

  # ─────────────────────────────────────────────────────────────────────────────
  # TC-IH-013: Upload a file and verify it appears on the confirmation page
  # Screen flow: Upload Page > Select File > Click Upload > Confirmation Page
  #              > Verify File Name Displayed
  # ─────────────────────────────────────────────────────────────────────────────
  @TC-IH-013 @Smoke @CICD
  Scenario: User uploads a file and the filename is confirmed on the result page
    Given I am on the file upload page
    When I upload the file "sample-upload.txt"
    Then the uploaded file "sample-upload.txt" should be displayed

  # ─────────────────────────────────────────────────────────────────────────────
  # TC-IH-014: Open new window via link and verify page content
  # Screen flow: Windows Page > Click New Window Link > New Window Page
  #              > Verify Heading Content
  # ─────────────────────────────────────────────────────────────────────────────
  @TC-IH-014 @Regression @CICD
  Scenario: User opens a new window link and verifies the new page content
    Given I am on the multiple windows page
    When I open the new window link
    Then I should see the new window page content

  # ─────────────────────────────────────────────────────────────────────────────
  # TC-IH-015: Full E2E flow - Login, interact with checkboxes, alerts and logout
  # Screen flow: Login Page > Secure Area > Checkboxes Page > Checkboxes Toggled
  #              > Alerts Page > Alert Accepted > Dropdown Page > Option Selected
  #              > Login Page > Logout Confirmed
  # ─────────────────────────────────────────────────────────────────────────────
  @TC-IH-015 @Smoke @CICD
  Scenario: Full E2E - logged in user interacts with multiple features then logs out
    Given I am on the login page
    When I login with valid credentials
    Then I should be redirected to the secure area
    And I should see a successful login message
    Given I am on the checkboxes page
    When I check checkbox 1
    And I uncheck checkbox 2
    Then checkbox 1 should be checked
    And checkbox 2 should be unchecked
    Given I am on the JavaScript alerts page
    When I trigger a JS alert and accept it
    Then the result should contain "You successfully clicked an alert"
    Given I am on the dropdown page
    When I select "Option 1" from the dropdown
    Then the selected option should be "Option 1"
    Given I am on the login page
    When I login with valid credentials
    And I click the logout button
    Then I should see a successful logout message
