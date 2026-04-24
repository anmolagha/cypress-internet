Feature: Form Authentication - Login, Secure Area and Logout

  # ─────────────────────────────────────────────────────────────────────────────
  # TC-IH-001: Full login flow with valid credentials
  # Screen flow: Login Page > Enter Credentials > Secure Area
  # ─────────────────────────────────────────────────────────────────────────────
  @TC-IH-001 @Smoke @CICD
  Scenario: Successful login with valid credentials redirects to secure area
    Given I am on the login page
    When I login with valid credentials
    Then I should be redirected to the secure area
    And I should see a successful login message

  # ─────────────────────────────────────────────────────────────────────────────
  # TC-IH-002: Login with invalid credentials shows error message
  # Screen flow: Login Page > Enter Wrong Credentials > Error Flash Message
  # ─────────────────────────────────────────────────────────────────────────────
  @TC-IH-002 @Smoke @Negative @CICD
  Scenario: Login with invalid credentials shows error flash message
    Given I am on the login page
    When I login with invalid credentials
    Then I should see an invalid login message

  # ─────────────────────────────────────────────────────────────────────────────
  # TC-IH-003: Full login and logout flow
  # Screen flow: Login Page > Valid Login > Secure Area > Logout > Login Page
  # ─────────────────────────────────────────────────────────────────────────────
  @TC-IH-003 @Smoke @CICD
  Scenario: User can log in and then successfully log out
    Given I am on the login page
    When I login with valid credentials
    Then I should be redirected to the secure area
    And I should see a successful login message
    When I click the logout button
    Then I should see a successful logout message
