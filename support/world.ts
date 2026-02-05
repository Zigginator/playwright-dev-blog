import { After, Before, Status } from '@cucumber/cucumber';
import { Browser, BrowserContext, chromium, Page } from '@playwright/test';

let page: Page;
let browser: Browser;
let context: BrowserContext;

Before(async function (Scenario) {
  try {
    console.log("\n", "Start Test " + Scenario.pickle.name);
    browser = await chromium.launch();
    context = await browser.newContext();
    page  = await context.newPage();
  
    
  } catch (error) {
    console.error('Test failed due to :', error);
    throw error;
  }
});


After(async function (Scenario) {
  if (Scenario.result?.status === Status.FAILED) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const rawName = Scenario.pickle.name ?? 'scenario';
    const safeName = rawName.replace(/[^a-zA-Z0-9-_]/g, '_').replace(/_+/g, '_');
    const filename = `${timestamp}_${safeName}.png`;

    this.attach(
       await page.screenshot({
        fullPage: false,
        path: `screenshots/${filename}.png`,
      }),
      'image/png',
    );
  }   
  await browser.close();
  console.log("\n", "End Test " + Scenario.pickle.name);
});

export { page, browser, context };