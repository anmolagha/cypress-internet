Feature: UI Interactions - Checkboxes, Dropdowns and Hovers

  # ─────────────────────────────────────────────────────────────────────────────
  # TC-IH-004: Check and uncheck checkboxes and verify states
  # Screen flow: Checkboxes Page > Toggle Checkboxes > Verify State
  # ─────────────────────────────────────────────────────────────────────────────
  @TC-IH-004 @Smoke @CICD
  Scenario: User can check and uncheck checkboxes independently
    Given I am on the checkboxes page
    When I check checkbox 1
    And I uncheck checkbox 2
    Then checkbox 1 should be checked
    And checkbox 2 should be unchecked

  # ─────────────────────────────────────────────────────────────────────────────
  # TC-IH-005: Select Option 1 from dropdown and verify selection
  # Screen flow: Dropdown Page > Select Option > Verify Selected Value
  # ─────────────────────────────────────────────────────────────────────────────
  @TC-IH-005 @Smoke @CICD
  Scenario: User selects Option 1 from the dropdown and value is retained
    Given I am on the dropdown page
    When I select "Option 1" from the dropdown
    Then the selected option should be "Option 1"

  # ─────────────────────────────────────────────────────────────────────────────
  # TC-IH-006: Select Option 2 from dropdown and verify selection
  # Screen flow: Dropdown Page > Select Different Option > Verify Updated Value
  # ─────────────────────────────────────────────────────────────────────────────
  @TC-IH-006 @Regression @CICD
  Scenario: User selects Option 2 from the dropdown and value updates correctly
    Given I am on the dropdown page
    When I select "Option 2" from the dropdown
    Then the selected option should be "Option 2"

  # ─────────────────────────────────────────────────────────────────────────────
  # TC-IH-007: Hover over figures and verify captions appear
  # Screen flow: Hovers Page > Hover Figure 1 > Caption Visible
  #              > Hover Figure 2 > Caption Visible > Hover Figure 3 > Caption Visible
  # ─────────────────────────────────────────────────────────────────────────────
  @TC-IH-007 @Regression @CICD
  Scenario: Hovering over each figure reveals its hidden caption
    Given I am on the hovers page
    When I hover over figure 1
    Then the caption for figure 1 should be visible
    And the caption for figure 1 should contain "user1"
    When I hover over figure 2
    Then the caption for figure 2 should be visible
    And the caption for figure 2 should contain "user2"
    When I hover over figure 3
    Then the caption for figure 3 should be visible
    And the caption for figure 3 should contain "user3"
