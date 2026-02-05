var reporter = require('cucumber-html-reporter');

// TODO: update the metadata values to be static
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
   