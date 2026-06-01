const fs = require('fs');
const path = require('path');

// Import placeholder mapping dari PDF util
(async () => {
  try {
    // Simulate placeholder extraction
    const templatePath = path.join(__dirname, 'format penerimaan klien.pdf');
    const templateBytes = fs.readFileSync(templatePath);
    
    const pdfjsLib = await import('pdfjs-dist/legacy/build/pdf.mjs');
    const pdf = await pdfjsLib.getDocument({
      data: new Uint8Array(templateBytes),
    }).promise;
    
    // Mock PLACEHOLDER_FIELD_MAP
    const PLACEHOLDER_FIELD_MAP = {
      Nama_Lengkap_Klien: "nama",
      Jenis_Kelamin: "jenisKelamin",
      Nomor_Register: "nomorRegister",
      Masa_Bimbingan: "masaBimbingan",
      Tempat_Lahir: "tempatLahir",
      Alamat: "alamat",
      Nomor_HP_Klien: "nomorHpKlien",
      Nama_PK: "namaPk",
      Tanggal_Lahir: "tanggalLahir",
      Agama: "agama",
      Pendidikan: "pendidikan",
      Kategori_Klien: "kategoriKlien",
      Perkara: "perkara",
      UPT_Asal: "uptAsal",
      Pekerjaan: "pekerjaan",
      Pekerjaan_Semula: "pekerjaan",
      Tinggi_Badan: "tinggiBadan",
      BeratBadan: "beratBadan",
      Kewarganegaraan: "kewarganegaraan",
      "Tinggi_Badan/BeratBadan": "tinggiBadanBeratBadan",
      "Tinggi_Badan/Berat_Badan": "tinggiBadanBeratBadan",
      "Tinggi_Badan/ Berat_Badan": "tinggiBadanBeratBadan",
      Pekerjaan_Terakhir: "pekerjaanTerakhir",
      Nama_Ayah: "namaAyah",
      Tanggal_Lahir_Ayah: "tanggalLahirAyah",
      Pekerjaan_Ayah: "pekerjaanAyah",
      Tempat_Tinggal_Ayah: "tempatTinggalAyah",
      Nama_Ibu: "namaIbu",
      Tanggal_Lahir_Ibu: "tanggalLahirIbu",
      Pekerjaan_Ibu: "pekerjaanIbu",
      Tempat_Tinggal_Ibu: "tempatTinggalIbu",
      Status_Perkawinan: "statusPerkawinan",
      "Nama_Istri/Suami": "namaIstriSuami",
      "Tanggal_Lahir_Istri/Suami": "tanggalLahirIstriSuami",
      "Asal_Istri/Suami": "asalIstriSuami",
      "Nama_Anak-anak": "namaAnakAnak",
    };
    
    console.log('=== VERIFIKASI PLACEHOLDER MAPPING ===\n');
    
    const allPlaceholders = new Set();
    
    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
      const page = await pdf.getPage(pageNum);
      const textContent = await page.getTextContent();
      const items = textContent.items || [];
      
      const pageText = items.map(item => String(item?.str || '')).join('');
      const placeholders = pageText.match(/\$\{[^}]*\}/g) || [];
      
      placeholders.forEach(p => allPlaceholders.add(p));
    }
    
    console.log('Checking all placeholders in mapping:\n');
    const unmappedPlaceholders = [];
    
    Array.from(allPlaceholders).sort().forEach(placeholder => {
      // Extract placeholder name
      let name = placeholder.replace(/\$\{|\}/g, '').trim();
      
      // Try different variations
      let found = PLACEHOLDER_FIELD_MAP[name];
      
      if (!found && name.includes('/')) {
        // Try normalized version
        name = name.split('/').map(p => p.trim()).join('/');
        found = PLACEHOLDER_FIELD_MAP[name];
      }
      
      if (found) {
        console.log(`✅ ${placeholder} → ${name} → ${found}`);
      } else {
        console.log(`❌ ${placeholder} → NOT MAPPED`);
        unmappedPlaceholders.push(placeholder);
      }
    });
    
    console.log(`\n${allPlaceholders.size} total placeholders`);
    console.log(`${allPlaceholders.size - unmappedPlaceholders.length} mapped`);
    if (unmappedPlaceholders.length > 0) {
      console.log(`${unmappedPlaceholders.length} UNMAPPED:`, unmappedPlaceholders);
    } else {
      console.log('✅ ALL PLACEHOLDERS MAPPED!');
    }
  } catch (error) {
    console.error('Error:', error.message);
  }
})();
