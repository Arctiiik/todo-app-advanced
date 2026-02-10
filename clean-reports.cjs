const fs = require('fs');
const path = require('path');

const reportDir = path.resolve('cypress/reports/mochawesome');

console.log(`Cleaning reports in: ${reportDir}`);

if (!fs.existsSync(reportDir)) {
  console.log('Report directory does not exist.');
  process.exit(0);
}

// Read all files in directory
const files = fs.readdirSync(reportDir);

// Files to delete: all except report.html
const filesToDelete = files
  .filter(f => f !== 'report.html')
  .map(f => path.join(reportDir, f));

console.log(`Will delete ${filesToDelete.length} files, keeping only report.html\n`);

let deleted = 0;
filesToDelete.forEach(file => {
  try {
    fs.unlinkSync(file);
    console.log(`✓ Deleted: ${path.basename(file)}`);
    deleted++;
  } catch (err) {
    console.error(`✗ Failed to delete ${path.basename(file)}: ${err.message}`);
  }
});

if (deleted === 0) {
  console.log('No files to clean.');
} else {
  console.log(`\n✓ Cleaned ${deleted} file(s). Only report.html is preserved.`);
}
