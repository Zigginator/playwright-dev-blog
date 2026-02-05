@home
Feature: Home
    As a user I want to visit the home page and see the main content

  Background:
    Given I am on the home page

  Scenario: TC 1 See main content
    Then I should see the main content

  Scenario: TC 2 Click on Article element
    When I click on the "Superman (2025) Review" article element
    Then I should be on the "superman" blog page
