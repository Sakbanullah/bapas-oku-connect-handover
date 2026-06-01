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
    
    // Halaman 2 - cari text di sekitar Tinggi/Berat Badan
    const page = await pdf.getPage(2);
    const textContent = await page.getTextContent();
    const items = textContent.items || [];
    
    console.log('=== HALAMAN 2 - ITEMS SEKITAR TINGGI/BERAT ===');
    items.slice(20, 35).forEach((item, i) => {
      console.log(`[${i+20}] '${item.str}' (X: ${Math.round(item?.transform?.[4])}, Y: ${Math.round(item?.transform?.[5])})`);
    });
  } catch (error) {
    console.error('Error:', error.message);
  }
})();
