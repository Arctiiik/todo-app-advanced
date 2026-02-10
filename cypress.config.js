const { defineConfig } = require('cypress');

// Generate timestamp
const now = new Date();
const dateStr = now.toISOString().slice(0, 10); // YYYY-MM-DD
const timeStr = ('0' + now.getHours()).slice(-2) + ':' + ('0' + now.getMinutes()).slice(-2); // HH:mm

// Build report title with optional spec name and timestamp
const specName = process.env.SPEC_NAME || 'Cypress Tests';
const reportTitle = `Todo App - ${specName} - ${dateStr} - ${timeStr}`;

module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://localhost:5173',
    viewportWidth: 1280,
    viewportHeight: 720,
    video: true,
    screenshotOnRunFailure: true,
    
    // Mochawesome configuration
    reporter: 'mochawesome',
    reporterOptions: {
      reportDir: 'cypress/reports/mochawesome',
      overwrite: false,
      html: true,
      json: true,
      charts: true,
      reportPageTitle: reportTitle,
      embeddedScreenshots: true,
      inlineAssets: true,
      reportFilename: process.env.REPORT_NAME || 'report_[datetime]',
      timestamp: 'longDate',
    },
    
    setupNodeEvents(on, config) {
      // implement node event listeners here
      return config;
    },
  },
});
