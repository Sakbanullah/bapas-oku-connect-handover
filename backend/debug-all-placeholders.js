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
    
    console.log('=== SEMUA PLACEHOLDER DI TEMPLATE PDF ===\n');
    
    const allPlaceholders = new Set();
    
    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
      const page = await pdf.getPage(pageNum);
      const textContent = await page.getTextContent();
      const items = textContent.items || [];
      
      const pageText = items.map(item => String(item?.str || '')).join('');
      const placeholders = pageText.match(/\$\{[^}]*\}/g) || [];
      
      if (placeholders.length > 0) {
        console.log(`Halaman ${pageNum}:`);
        placeholders.forEach(p => {
          allPlaceholders.add(p);
          console.log(`  - ${p}`);
        });
        console.log('');
      }
    }
    
    console.log(`\nTotal placeholder unik: ${allPlaceholders.size}`);
    console.log('Semua placeholder unik:');
    Array.from(allPlaceholders).sort().forEach(p => console.log(`  - ${p}`));
  } catch (error) {
    console.error('Error:', error.message);
  }
})();
