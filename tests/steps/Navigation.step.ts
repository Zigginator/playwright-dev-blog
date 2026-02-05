import { Then, When } from "@cucumber/cucumber";
import { page } from '../../support/world';
import { expect } from "@playwright/test";
import { Navigation } from "../partials/Navigation";

const navigation = new Navigation();

When("I switch to Dark Mode", async () => {
    await page.getByRole('button', { name: 'Switch to Dark Mode' }).click();
});
Then("I should see the site in Dark Mode", async () => {
    await expect(page.getByRole('button', { name: 'Switch to Light Mode' })).toBeVisible();
});

When("I click on the {string} blog type link", async (navLink) => {
    await page.getByRole('link', { name: navLink, exact: true }).click();
});

Then("I should be on the {string} blog type page", async (blogType) => {
    await expect(page.url()).toContain(blogType);
    await expect(page.getByRole('heading', { name: blogType })).toBeVisible();
});
