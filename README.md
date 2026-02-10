# playwright-dev-blog
This repository is setup with the intention to be an easy to follow guide and introduction to Playwright and Cucumber. The intention is to empower you to be able to modify this repository for running tests on your own projects.
Current implementation has test case examples for my personal dev blog project, to demonstrate ideal dir setup.

Contributors are welcome!

![Static Badge](https://img.shields.io/badge/license-ISC-97CA00)

***This README follows the set up of this project to better understand how Playwright and Cucumber work together***  

## Installation steps
Install playwright
```
npm init playwright@latest
```

Once finished selecting the prompts for the above, install cucumber as dev dependency
```
npm i --save-dev @cucumber/cucumber
```

Install ts-node and types/node as dev dependencies
```
npm i --save-dev ts-node @types/node
```

## cucumber.json setup
copy this snippet into `cucumber.json` (create the file in root dir)
```
{
  "default": {
    "paths": [
      "tests/features/"
    ],
     "requireModule": [
      "ts-node/register"
    ],
    "require": [
      "tests/steps/**/*.ts",
      "tests/steps/**/*.tsx",
      "support/**/*.ts"
    ],
    "formatOptions": {
      "snippetInterface": "async-await"
    },
    "format": [
      [
        "html",
        "report/cucumber-report.html"
      ],
      "summary",
      "progress-bar",
      "json:./report/cucumber-report.json"
    ]
  }
}
```
### Important to note
- The `paths` key is where the cucumber features will live. These are test scenarios.
- The require key is where your test steps live. These are the steps called by the feature files in the `paths` value.
- You can set the path of your `format` value for the cucumber-report json and html where you want on your project. The report directory is the appropriate home for it. And this will be important later, as our report plugin will need the same dir to access the results.

Given this info, create `features`, `steps`, and `pages` dirs under test dir
* The pages dir is to solidify our Page Object model approach by simplifying and isolating the variables and actions related to each page on our site

## settings.json
Create dir for local vscode settings.json file and add this:
```
{
    "editor.quickSuggestions": {
        "other": "on",
        "comments": "off",
        "strings": "on"
    },
    "cucumberautocomplete.steps": [
        "tests/steps/*.ts",
        "tests/steps/*.tsx",
        "support/*.ts"
    ],
    "cucumberautocomplete.syncfeatures": "tests/features/*.feature",
    "cucumberautocomplete.strictGherkinCompletion": true,
}
```
This should work with the [Cucumber (Gherkin) Full Support](https://marketplace.visualstudio.com/items?itemName=alexkrechik.cucumberautocomplete) extension for proper autocomplete and step definition in feature files

## World file setup
Before we write our `steps`, `features`, and `page` object files we should set up our cucumber `world` object.  
The `world` object is the state management, it holds the context for that test scenario's variables and data between each step. For example with maintaining the logged in state for your test scenario.  

Setting this up correctly can be crucial in making sure we're prepared for test cases where we might open another tab in the test.  

Not that the project this is testing requires a complex test, that's keeping track of multiple pages. But it would have helped me in the past, and hopefully this can help someone else who runs into a similar situation.  

### Page object
Set up of the page object (of type Page from '@playwright/test') is done in here for clean reference in test steps files.

### Hooks
To save repetitive code and by personalising your testing experience with additional functions per test: you can use Cucumber's Before and After hooks.

In this project I have set up the hooks in the world.ts file. You can technically home these in their own hooks.ts file, or literally anywhere as Cucumber finds and calls these hooks at compile time (like how feature files work).

I keep mine in the `world.ts` file as its the pattern I'm familiar working with.
Benefits of the Before and After hooks are:
- Manually starting and closing your sessions per scenario 
- Call custom console.logs and other functions when tests start, finish or even fail. 

## Setup of Steps file
The Steps in Cucumber are responsible for the actions you intend to make for each scenario in the Features file.

The `tests/steps` dir you made earlier is where your steps files will live.

step file name example
```
example.step.ts
```

## Setup of Features file
The Features file in Cucumber is responsible for the human readable test scenarios and their steps. The Gherkin syntax makes it easy for non technical team members to help write tests.

The `tests/features` dir you made earlier is where your feature files will live.

feature file name example
```
example.feature
```

## Reusable steps and dynamic values in tests
You might be confused coming from a web dev background how the steps and features work together:

### Reusable steps
A benefit of Cucumber is not only are the test steps human readable but can be reused across other feature files, as Cucumber fetches the steps and features at compile time.  

For example you can write a test step to navigate/goto to a particular page of your site just once across all your tests. And then refer to it from any of your feature files regardless where its stored in your steps file.  

Although it is recommended to put these global steps in a global steps file for cleanliness.  

e.g. see the `tests\steps\Shared.step.ts` file and its usage in both `tests\features\Home.feature` and `tests\features\Navigation.feature`  

### Dynamic values using cucumber expressions
Cucumber expressions are a handy way to call a test multiple times without writing different variations of that same test.  
For example you can write a test in your steps file to find a heading on a page like this:  
```
Then("the page should have the heading {string}", async (headingText) => {
    await expect(page.getByRole('heading', { name: "headingText" })).toBeVisible();
});
```

And then pass in a different value for the string you're looking for in the feature file like this:  
```
Then the page should have the heading "About"
```

I have found this especially handy for actions (When tests), when you want to test what happens when entering different inputs into a form for form validation testing. e.g. Happy Case, Sad Case, Edge Case.  

String isn't the only parameter type you can use, you can use `word` (matches words with no whitespace), `int`, `float`, and more.  

## Running the test
- Use tag at top of feature file
- Refer to that tag in your script thats called from package.json
e.g.  
```
    "home": "npx cucumber-js --tags @home",

```
run using
```
    npm run home
```

## Generate report and custom report UI
### Generating report
Currently, in order to open your report you would have to open the cucumber-report.html file that's generated each time you run a test command. Either manually or through a custom script in your package.json.  
This is currently configured in our `cucumber.json` file to create a `cucumber-report.html` and `cucumber-report.json` report files upon each test.  
It is recommended upon installing cucumber via npm to also install `cucumber-html-reporter` according to online documentation if you want a prettier format.  

### Custom report UI benefits
I have found `cucumber-html-reporter` and `Allure` to be the best looking reporting tools, however this repo is for setup with the former as I have more experience with it. 
What makes them accessible is that they represent the results in charts, and present and organise your results into collapsable accordions for further investigation.  
As a result the UI is very user friendly.  

### Option A. Installing cucumber-html-reporter

#### Install the package
```
npm i --save-dev cucumber-html-reporter
```

You get to choose between 4 themes `bootstrap`, `hierarchy`, `foundation`, and `simple`.  
You can see the preview of the four report themes on the [npmjs page for this package](https://www.npmjs.com/package/cucumber-html-reporter)  

I would stick with the bootstrap theme as its the most presentable of the four.  

#### Set up index.js file
Following the guide linked earlier, we now create the index.js file and put in the following:  
```
var reporter = require('cucumber-html-reporter');

var options = {
        theme: 'bootstrap',
        jsonFile: 'report/cucumber-report.json',
        output: 'report/cucumber-report.html',
        reportSuiteAsScenarios: true,
        scenarioTimestamp: true,
        launchReport: true,
        metadata: {
            "Test Environment": "Local",
            "Browser": "Chrome",
            "Platform": "Windows 10",
            "Parallel": "Scenarios",
            "Executed": "Local"
        },
        failedSummaryReport: true,
    };

    reporter.generate(options);
   
```
- In my experience this file was kept in the `support` dir, so thats where I'll keep the `index.js` file in this project. Important to note as our `report` script in the package.json will need to know where it lives.  
- Also remember to match the `jsonFile` and `output` dir values to what you have set it to in your `cucumber.json` file if you have changed it.  

### Option B. Installing Allure
[Follow installation steps here ](https://allurereport.org/docs/cucumberjs/)

### Generate report
Now run your tests and then once that is finished run  
```
npm run report
```

## Environment variables
Quick walkthrough for setting up .env on your project to test on different environments. Comes in handy when setting up your build pipeline to work with different env variables.

### Install .env
```
npm i --save-dev dotenv
```

I have kept my `.env` file very simple containing two variables like this:
```
# Local development
ENV=development
BASE_URL=http://localhost:3000


# Production 
# ENV=production
# BASE_URL=https://google.com
```

### Set up with cucumber
You might have noticed when you install a vanilla Playwright setup you are provided with a `playwright.config.ts` file which has .env setup commented out.    
For those of us that walk the path of the mighty Cuke we have some additional setup.     

In your `cucumber.json` add this dir to the top of your `"require"` array:
```
"support/env.ts",
```

Next create that file in your `support` dir (where your `world.ts` file lives), and add the following:
```
import dotenv from 'dotenv';
import path from 'path';
dotenv.config({ path: path.resolve(__dirname, '../.env') });
```

And now in our Given step we can refer to the url of our current environment with this import:
```
const base = process.env.BASE_URL;
```
Feel free to look at the `tests/steps/Shared.step.ts` for the full implementation. But thats our .env setup, done!

## FYI good a11y = good time
Not all projects are perfect, and will require some creativity to target the right element in your test steps.    
To aid with this common issue Playwright has their own tool called playwright codegen.
```
npx playwright codegen
```
Running this script will open a chromium browser and blank inspector that record your clicks, identify elements, and assert basic outcomes.

## CI/CD setup
Comiing soon

## Running test for multiple tabs
Coming soon

### references
- [Playwright setup](https://playwright.dev/docs/intro)
- [Playwright codegen](https://playwright.dev/docs/codegen)
- [Playwright and Cucumber setup](https://www.browserstack.com/guide/playwright-cucumber)
- [Cucumber Expressions](https://github.com/cucumber/cucumber-expressions?tab=readme-ov-file#cucumber-expressions)
- [cucumber-html-reporter npmjs page](https://www.npmjs.com/package/cucumber-html-reporter)
- [cucumber-html-reporter github page](https://github.com/gkushang/cucumber-html-reporter)
- [Allure Report](https://allurereport.org/docs/cucumberjs/)

### extensions to install
- [Cucumber (Gherkin) Full Support](https://marketplace.visualstudio.com/items?itemName=alexkrechik.cucumberautocomplete)
Warning: this will not work with the Cucumber for Visual Studio Code extension. Just install this linked one only.