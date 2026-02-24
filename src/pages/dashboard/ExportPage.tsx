import { useState } from "react";
import { dummySuratKeluar, dummySuratMasuk, dummyBukuSurat } from "@/lib/dummy-data";
import { Download, FileSpreadsheet } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import * as XLSX from "xlsx";

const ExportPage = () => {
  const [jenis, setJenis] = useState<"keluar" | "masuk">("keluar");
  const [tahun, setTahun] = useState("2026");
  const [bukuFilter, setBukuFilter] = useState("");
  const { toast } = useToast();

  const years = Array.from(new Set([
    ...dummySuratKeluar.map(s => s.tanggal.slice(0, 4)),
    ...dummySuratMasuk.map(s => s.tanggal.slice(0, 4)),
  ])).sort().reverse();

  const handleExport = () => {
    let rows: Record<string, string>[] = [];

    if (jenis === "keluar") {
      let filtered = dummySuratKeluar.filter(s => s.tanggal.startsWith(tahun));
      if (bukuFilter) filtered = filtered.filter(s => s.bukuId === bukuFilter);
      rows = filtered.map(s => ({
        "Nomor Surat": s.nomorSurat,
        "Tanggal": s.tanggal,
        "Buku": dummyBukuSurat.find(b => b.id === s.bukuId)?.kode || "",
        "Alamat Tujuan": s.alamatTujuan,
        "Perihal": s.perihal,
        "Dibuat Oleh": s.createdBy,
      }));
    } else {
      let filtered = dummySuratMasuk.filter(s => s.tanggal.startsWith(tahun));
      if (bukuFilter) filtered = filtered.filter(s => s.bukuId === bukuFilter);
      rows = filtered.map(s => ({
        "Nomor Surat": s.nomorSurat,
        "Tanggal": s.tanggal,
        "Surat Dari": s.suratDari,
        "Perihal": s.perihal,
        "Buku": dummyBukuSurat.find(b => b.id === s.bukuId)?.kode || "",
      }));
    }

    if (rows.length === 0) {
      toast({ title: "Kosong", description: "Tidak ada data untuk di-export", variant: "destructive" });
      return;
    }

    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, `Surat ${jenis === "keluar" ? "Keluar" : "Masuk"}`);
    XLSX.writeFile(wb, `surat_${jenis}_${tahun}.xlsx`);
    toast({ title: "Berhasil", description: `File surat_${jenis}_${tahun}.xlsx berhasil di-download` });
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground flex items-center gap-2"><FileSpreadsheet size={24} /> Export Excel</h1>
      <div className="bg-card rounded-xl p-8 shadow-sm border border-border max-w-xl space-y-6">
        <div>
          <label className="text-sm font-medium text-foreground mb-2 block">Jenis Surat</label>
          <div className="flex gap-3">
            <button onClick={() => setJenis("keluar")} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${jenis === "keluar" ? "bg-navy text-primary-foreground" : "bg-muted text-foreground"}`}>Surat Keluar</button>
            <button onClick={() => setJenis("masuk")} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${jenis === "masuk" ? "bg-navy text-primary-foreground" : "bg-muted text-foreground"}`}>Surat Masuk</button>
          </div>
        </div>
        <div>
          <label className="text-sm font-medium text-foreground mb-2 block">Tahun</label>
          <select value={tahun} onChange={e => setTahun(e.target.value)} className="h-10 rounded-md border border-input bg-background px-3 text-sm w-full">
            {years.map(y => <option key={y} value={y}>{y}</option>)}
          </select>
        </div>
        <div>
          <label className="text-sm font-medium text-foreground mb-2 block">Filter Buku (opsional)</label>
          <select value={bukuFilter} onChange={e => setBukuFilter(e.target.value)} className="h-10 rounded-md border border-input bg-background px-3 text-sm w-full">
            <option value="">Semua Buku</option>
            {dummyBukuSurat.map(b => <option key={b.id} value={b.id}>{b.kode} - {b.nama}</option>)}
          </select>
        </div>
        <button onClick={handleExport} className="w-full bg-navy text-primary-foreground h-11 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-navy-light transition-colors">
          <Download size={18} /> Export ke Excel
        </button>
      </div>
    </div>
  );
};

export default ExportPage;
