import { Given } from "@cucumber/cucumber";
import { page } from "../../support/world";

const base = process.env.BASE_URL;
if (!base) {
    throw new Error("Environment variable BASE_URL is not defined");
}

Given("I am on the home page", async () => {
    await page.goto(base);
    const current = page.url();
    if (!current.startsWith(base)) {
        throw new Error(`Navigation mismatch: expected ${base}, got ${current}`);
    }
});
