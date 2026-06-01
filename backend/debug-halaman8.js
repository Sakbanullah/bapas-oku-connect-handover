const fs = require('fs');
const path = require('path');

(async () => {
  try {
    const pdfjsLib = await import('pdfjs-dist/legacy/build/pdf.mjs');
    const templatePath = path.join(__dirname, 'format penerimaan klien.pdf');
    const templateBytes = fs.readFileSync(templatePath);
    
    const pdf = await pdfjsLib.getDocument({
      data: new Uint8Array(templateBytes),
    }).promise;
    
    // Halaman 8 - cari text di sekitar Status Perkawinan
    const page = await pdf.getPage(8);
    const textContent = await page.getTextContent();
    const items = textContent.items || [];
    
    console.log('=== HALAMAN 8 - FULL TEXT ===');
    const allText = items.map(item => item.str).join('');
    console.log(allText);
    
    console.log('\n=== ITEMS SEKITAR STATUS PERKAWINAN ===');
    items.slice(15, 35).forEach((item, i) => {
      console.log(`[${i+15}] '${item.str}'`);
    });
  } catch (error) {
    console.error('Error:', error.message);
  }
})();
