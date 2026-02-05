@home
Feature: Navigation
    As a user I want to navigate through the blog types and switch between light and dark modes
    
    Background:
        Given I am on the home page
    
    Scenario: TC 1 Switch to Dark Mode
        When I switch to Dark Mode
        Then I should see the site in Dark Mode
    
    Scenario: TC 2 Click on Blog Type link
        When I click on the "Dev" blog type link
        Then I should be on the "dev" blog type page