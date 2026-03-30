const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  console.log('Starting PDF generation...');
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  const htmlPath = 'file:///' + path.join(__dirname, '..', 'Technical_Report.html').replace(/\\/g, '/');
  console.log('Loading page:', htmlPath);
  
  await page.goto(htmlPath, { waitUntil: 'networkidle0' });
  
  const pdfPath = path.join(__dirname, '..', 'Technical_Report.pdf');
  await page.pdf({
    path: pdfPath,
    format: 'A4',
    printBackground: true,
    margin: { top: '0', right: '0', bottom: '0', left: '0' }
  });
  
  await browser.close();
  console.log('PDF successfully generated at:', pdfPath);
})();
