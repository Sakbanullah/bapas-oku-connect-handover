const fs = require('fs');
const path = require('path');
const { generateKlienRegistrationPdf } = require('./utils/klienRegistrationPdf');

(async () => {
  try {
    const mockKlien = {
      nama: "Haikal Tirta Albanna",
      jenis_kelamin: "L",
      nomor_register: "REG-12345",
      tempat_lahir: "Palembang",
      alamat_lengkap: "Jalan Hijrah, Kelurahan Kemelak Bindung Langit, Kecamatan Baturaja Timur, Kabupaten OKU Induk, Sumatera Selatan",
      nomor_hp_klien: "081234567890",
      nama_pk: "Agus PK",
      tanggal_lahir: "2003-06-25",
      agama: "ISLAM",
      pendidikan: "s3",
      kategori_klien: "DEWASA",
      tindak_pidana: "Programer",
      upt_asal: "Bapas Palembang",
      masa_pembimbingan: "12",
      pekerjaan_semula: "Programer",
      tinggi_badan: "170",
      berat_badan: "60",
      kewarganegaraan: "Indonesia",
      pekerjaan_terakhir: "Programer",
      nama_ayah: "adalah",
      tanggal_lahir_ayah: "1945-08-17",
      pekerjaan_ayah: "Adalah Pokonya",
      tempat_tinggal_ayah: "Jalan Hijrah, Kelurahan Kemelak Bindung Langit, Kecamatan Baturaja Timur, Kabupaten OKU Induk, Sumatera Selatan",
      nama_ibu: "Adalah Pokonya",
      tanggal_lahir_ibu: "1947-06-17",
      pekerjaan_ibu: "Adalah Pokonya",
      tempat_tinggal_ibu: "Jalan Hijrah, Kelurahan Kemelak Bindung Langit, Kecamatan Baturaja Timur, Kabupaten OKU Induk, Sumatera Selatan",
      status_perkawinan: "BELUM KAWIN",
      nama_pasangan: "Adalah Pokonya",
      tanggal_lahir_pasangan: "1977-04-28",
      asal_pasangan: "Adalah Pokonya",
      nama_anak: "Adalah Pokonya",
    };

    const { bytes, fileName } = await generateKlienRegistrationPdf(mockKlien);
    fs.writeFileSync(path.join(__dirname, 'test-output.pdf'), bytes);
    console.log(`Success! PDF generated at: ${path.join(__dirname, 'test-output.pdf')}`);
  } catch (error) {
    console.error('Error:', error.message);
  }
})();
