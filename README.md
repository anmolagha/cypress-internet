# Cypress BDD Portfolio — The Internet Herokuapp

End-to-end test automation suite built with **Cypress 13 + JavaScript + Cucumber BDD** targeting [the-internet.herokuapp.com](https://the-internet.herokuapp.com). Demonstrates real-world QA automation practices including Page Object Model, BDD feature files with multi-screen E2E flows, and CI/CD via GitHub Actions.

---

## Application Under Test

| Application | URL | Coverage |
|---|---|---|
| The Internet Herokuapp | https://the-internet.herokuapp.com | Form Authentication, Checkboxes, Dropdown, Hovers, JS Alerts, Data Tables, File Upload, Multiple Windows, Drag and Drop |

---

## Project Structure

```
cypress-internet/
├── cypress/
│   ├── e2e/features/
│   │   ├── Authentication.feature        # TC-IH-001 to TC-IH-003
│   │   ├── UIInteractions.feature        # TC-IH-004 to TC-IH-007
│   │   ├── AlertsAndTables.feature       # TC-IH-008 to TC-IH-012
│   │   └── AdvancedInteractions.feature  # TC-IH-013 to TC-IH-015
│   ├── support/
│   │   ├── pages/
│   │   │   ├── LoginPage.js              # Form Auth locators and actions
│   │   │   └── Pages.js                 # Checkbox, Dropdown, Alerts, Tables,
│   │   │                                #   DragDrop, FileUpload, Windows, Hovers
│   │   ├── step_definitions/
│   │   │   ├── authSteps.js             # Login/logout step implementations
│   │   │   └── pageSteps.js             # All other page step implementations
│   │   └── commands.js                  # Custom Cypress commands
│   └── fixtures/
│       └── sample-upload.txt            # Test file used in upload scenario
├── .github/workflows/cypress.yml        # GitHub Actions CI/CD
├── cypress.config.js                    # Cypress config + Cucumber plugin setup
└── package.json
```

---

## Test Coverage — 15 Scenarios

| Test ID | Scenario | Screens Covered | Tags |
|---|---|---|---|
| TC-IH-001 | Successful login redirects to secure area | Login → Secure Area | Smoke, CICD |
| TC-IH-002 | Invalid login shows error flash message | Login → Error Message | Smoke, Negative, CICD |
| TC-IH-003 | User logs in then logs out successfully | Login → Secure Area → Logout → Login | Smoke, CICD |
| TC-IH-004 | Check and uncheck checkboxes independently | Checkboxes → Toggle → Verify State | Smoke, CICD |
| TC-IH-005 | Select Option 1 from dropdown | Dropdown → Select → Verify | Smoke, CICD |
| TC-IH-006 | Select Option 2 from dropdown | Dropdown → Select → Verify | Regression, CICD |
| TC-IH-007 | Hover reveals caption on all 3 figures | Hovers → Figure 1, 2, 3 → Captions | Regression, CICD |
| TC-IH-008 | JS Alert triggered, accepted, result verified | Alerts → Accept → Result Text | Smoke, CICD |
| TC-IH-009 | JS Confirm accepted and result verified | Alerts → Accept Confirm → Result | Smoke, CICD |
| TC-IH-010 | JS Confirm dismissed and result verified | Alerts → Dismiss Confirm → Result | Regression, CICD |
| TC-IH-011 | Data table displays rows with correct data | Tables → View Data → Assert Cell | Smoke, CICD |
| TC-IH-012 | Sort data table by last name alphabetically | Tables → Sort → Verify Order | Regression, CICD |
| TC-IH-013 | Upload file and confirm on result page | Upload → Select File → Submit → Confirm | Smoke, CICD |
| TC-IH-014 | Open new window link and verify content | Windows → New Window → Verify Heading | Regression, CICD |
| TC-IH-015 | Full E2E: login, checkboxes, alerts, dropdown, logout | Login → Secure → Checkboxes → Alerts → Dropdown → Logout | Smoke, CICD |

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm

### Installation

```bash
git clone https://github.com/YOUR_USERNAME/cypress-internet.git
cd cypress-internet
npm install
```

### Running Tests

```bash
# Run all tests headless
npm test

# Run smoke tests only
npm run test:smoke

# Run regression tests only
npm run test:regression

# Run in headed mode (watch the browser)
npm run test:headed

# Open Cypress interactive runner
npm run test:open

# Run a single scenario by tag
npx cypress run --env tags="@TC-IH-015"
```

---

## Design Decisions

**Page Object Model with getter-based locators** — Each page class defines locators as JavaScript `get` properties (e.g. `get usernameInput() { return cy.get('#username'); }`). This keeps locators co-located with their page, lazily evaluated per call, and immediately visible at the top of each class — mirroring the `@FindBy` pattern from the Selenium suite.

**Separate page classes per concern** — `LoginPage.js` handles authentication only. All other pages live in `Pages.js` grouped logically. This mirrors the `PageFactory` + `Page` split from the Selenium suite.

**Step definitions are thin** — All logic lives in page object methods. Step definitions contain a single method call each. This is the same pattern used in the Playwright and Selenium suites — steps describe *what*, pages describe *how*.

**BDD feature files** — Written in plain Gherkin so any stakeholder can read and validate the test intent. Each scenario includes a comment block describing the exact screen navigation path — useful for recruiters and team members alike.

**Tag-based execution** — Every scenario is tagged by ID (`@TC-IH-001`), scope (`@Smoke`, `@Regression`, `@Negative`) and pipeline (`@CICD`). This mirrors the tagging approach used in both the Playwright and Selenium suites, making the portfolio consistent across all three frameworks.

---

## CI/CD — GitHub Actions

Tests run automatically on every push and pull request. The workflow is defined in `.github/workflows/cypress.yml`. Reports and videos are uploaded as build artifacts.

Add this badge to the top of your README after pushing to GitHub:

```markdown
![Cypress Tests](https://github.com/YOUR_USERNAME/cypress-internet/actions/workflows/cypress.yml/badge.svg)
```

---

## Tech Stack

- [Cypress 13](https://www.cypress.io/) — Browser automation and test framework
- [@badeball/cypress-cucumber-preprocessor](https://github.com/badeball/cypress-cucumber-preprocessor) — Cucumber/BDD integration
- JavaScript (CommonJS) — Language
- Node.js 18 — Runtime
- GitHub Actions — CI/CD pipeline
