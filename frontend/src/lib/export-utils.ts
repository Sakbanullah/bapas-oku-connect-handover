import * as ExcelJS from 'exceljs';

export const exportSuratKeluarByBuku = async (
  data: any[],
  bukuList: any[],
  fileName: string = 'Surat_Keluar'
) => {
  const grouped = data.reduce((acc: any, item) => {
    const buku = bukuList.find(b => b.id === item.bukuId);
    const bukuKey = buku?.kode || 'Unknown';
    if (!acc[bukuKey]) acc[bukuKey] = [];
    acc[bukuKey].push(item);
    return acc;
  }, {});

  for (const [bukuKode, items] of Object.entries(grouped)) {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Data');

    worksheet.columns = [
      { header: 'Tanggal', key: 'tanggal', width: 12 },
      { header: 'Nomor Surat', key: 'nomorSurat', width: 25 },
      { header: 'Tujuan', key: 'alamatTujuan', width: 30 },
      { header: 'Perihal', key: 'perihal', width: 30 },
    ];

    worksheet.addRows(items as ExcelJS.Row[]);

    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${fileName}_${bukuKode}_${new Date().toISOString().slice(0, 10)}.xlsx`;
    link.click();
    URL.revokeObjectURL(url);
  }
};

export const exportSuratMasukByBuku = async (
  data: any[],
  bukuList: any[],
  fileName: string = 'Surat_Masuk'
) => {
  const grouped = data.reduce((acc: any, item) => {
    const buku = bukuList.find(b => b.id === item.bukuId);
    const bukuKey = buku?.kode || 'Unknown';
    if (!acc[bukuKey]) acc[bukuKey] = [];
    acc[bukuKey].push(item);
    return acc;
  }, {});

  for (const [bukuKode, items] of Object.entries(grouped)) {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Data');

    worksheet.columns = [
      { header: 'Tanggal', key: 'tanggal', width: 12 },
      { header: 'Nomor Surat', key: 'nomorSurat', width: 25 },
      { header: 'Dari', key: 'suratDari', width: 30 },
      { header: 'Perihal', key: 'perihal', width: 30 },
    ];

    worksheet.addRows(items as ExcelJS.Row[]);

    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${fileName}_${bukuKode}_${new Date().toISOString().slice(0, 10)}.xlsx`;
    link.click();
    URL.revokeObjectURL(url);
  }
};
