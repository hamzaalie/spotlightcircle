/**
 * Technical Report PDF Generator
 * Run: node scripts/generate-report-pdf.js
 * Opens an HTML file in the browser - use Ctrl+P to save as PDF
 */
const fs = require('fs');
const path = require('path');

const header = fs.readFileSync(path.join(__dirname, 'report-parts', 'header.html'), 'utf8');
const content = fs.readFileSync(path.join(__dirname, 'report-parts', 'content.html'), 'utf8');
const diagrams = fs.readFileSync(path.join(__dirname, 'report-parts', 'diagrams.html'), 'utf8');
const footer = fs.readFileSync(path.join(__dirname, 'report-parts', 'footer.html'), 'utf8');

const fullHtml = header + content + diagrams + footer;
const outPath = path.join(__dirname, '..', 'Technical_Report.html');
fs.writeFileSync(outPath, fullHtml, 'utf8');

console.log(`\n✅ Technical Report generated at:\n   ${outPath}\n`);
console.log('📄 To save as PDF:');
console.log('   1. Open Technical_Report.html in your browser');
console.log('   2. Press Ctrl+P (or Cmd+P on Mac)');
console.log('   3. Set Destination to "Save as PDF"');
console.log('   4. Ensure "Background graphics" is checked');
console.log('   5. Set margins to "None" or "Minimum"');
console.log('   6. Click Save\n');

// Auto-open in default browser
const { exec } = require('child_process');
exec(`start "" "${outPath}"`);
