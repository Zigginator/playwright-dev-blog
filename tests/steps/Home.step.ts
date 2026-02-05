import { Given, Then, When } from "@cucumber/cucumber";
import { page } from '../../support/world';
import { expect } from "@playwright/test";
import { Home } from "../pages/Home";

const home = new Home();

Then("I should see the main content", async () => {
    await expect(page.getByRole('main')).toBeVisible();
});

When("I click on the {string} article element", async function (articleTitle) {
    await page.getByRole('article').filter({ hasText: articleTitle }).click();
});

Then("I should be on the {string} blog page", async (blogUrl) => {
    await expect(page.url()).toContain(blogUrl);
});
