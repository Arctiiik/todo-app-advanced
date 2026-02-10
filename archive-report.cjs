const fs = require('fs');
const path = require('path');

const sourceFile = path.resolve('cypress/reports/mochawesome/report.html');
const testResultsDir = path.resolve('test-results');

// Generate timestamp: YYYY-MM-DD_HH-mm
const now = new Date();
const dateStr = now.toISOString().slice(0, 10); // YYYY-MM-DD
const timeStr = ('0' + now.getHours()).slice(-2) + '-' + ('0' + now.getMinutes()).slice(-2); // HH-mm

const archiveName = `cypress_report_${dateStr}_${timeStr}.html`;
const destFile = path.join(testResultsDir, archiveName);

// Create test-results directory if it doesn't exist
if (!fs.existsSync(testResultsDir)) {
  fs.mkdirSync(testResultsDir, { recursive: true });
}

// Check if source file exists
if (!fs.existsSync(sourceFile)) {
  console.error(`✗ Source file not found: ${sourceFile}`);
  process.exit(1);
}

// Copy file to test-results
try {
  fs.copyFileSync(sourceFile, destFile);
  console.log(`✓ Archived report to: test-results/${archiveName}`);
  
  // Delete original report.html
  fs.unlinkSync(sourceFile);
  console.log(`✓ Deleted original: cypress/reports/mochawesome/report.html`);
} catch (err) {
  console.error(`✗ Failed to archive report: ${err.message}`);
  process.exit(1);
}
