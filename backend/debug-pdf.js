const fs = require('fs');
const path = require('path');

(async () => {
  try {
    const pdfjsLib = await import("pdfjs-dist/legacy/build/pdf.mjs");
    const templatePath = path.join(__dirname, 'format penerimaan klien.pdf');
    const templateBytes = fs.readFileSync(templatePath);
    
    const pdf = await pdfjsLib.getDocument({
      data: new Uint8Array(templateBytes),
    }).promise;
    
    console.log(`Total halaman: ${pdf.numPages}\n`);
    
    // Scan halaman 2 dan 8
    for (const pageNum of [2, 8]) {
      console.log(`\n=== HALAMAN ${pageNum} ===`);
      const page = await pdf.getPage(pageNum);
      const textContent = await page.getTextContent();
      const items = textContent.items || [];
      
      // Tampilkan all text items
      console.log('Text items:');
      items.forEach((item, i) => {
        const text = String(item?.str || '');
        if (text.includes('$') || text.includes('Tinggi') || text.includes('Berat') || text.includes('Status') || text.includes('Perkawinan')) {
          console.log(`  [${i}] "${text}" (Y: ${Math.round(item?.transform?.[5])}, X: ${Math.round(item?.transform?.[4])})`);
        }
      });
      
      // Tampilkan all placeholders
      const pageText = items.map(item => String(item?.str || '')).join('');
      const placeholders = pageText.match(/\$\{[^}]*\}/g) || [];
      console.log(`\nPlaceholders ditemukan: ${placeholders.join(', ')}`);
    }
  } catch (error) {
    console.error('Error:', error.message);
    console.error(error.stack);
  }
})();
