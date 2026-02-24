import { useState } from "react";
import {
  dummySuratKeluar,
  dummySuratMasuk,
  dummyBukuSurat,
} from "@/lib/dummy-data";
import { Download, FileSpreadsheet } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import * as XLSX from "xlsx";

export interface SuratMasuk {
  id: string;
  tanggal: string;
  nomorSurat: string;
  suratDari: string;
  perihal: string;
  pdfFile?: string;
  createdAt: string;
}

const ExportPage = () => {
  const [jenis, setJenis] = useState<"keluar" | "masuk">("keluar");
  const [tahun, setTahun] = useState("2026");
  const { toast } = useToast();

  const years = Array.from(
    new Set([
      ...dummySuratKeluar.map((s) => s.tanggal.slice(0, 4)),
      ...dummySuratMasuk.map((s) => s.tanggal.slice(0, 4)),
    ]),
  )
    .sort()
    .reverse();

  const handleExport = () => {
    const wb = XLSX.utils.book_new();

    if (jenis === "keluar") {
      const filtered = dummySuratKeluar.filter((s) =>
        s.tanggal.startsWith(tahun),
      );

      if (filtered.length === 0) {
        toast({
          title: "Kosong",
          description: "Tidak ada data untuk di-export",
          variant: "destructive",
        });
        return;
      }

      // Group by bukuId
      const bukuGroups = dummyBukuSurat
        .map((b) => ({
          buku: b,
          data: filtered.filter((s) => s.bukuId === b.id),
        }))
        .filter((g) => g.data.length > 0);

      bukuGroups.forEach((group) => {
        const rows = group.data.map((s) => ({
          Tanggal: s.tanggal,
          "Nomor Surat": s.nomorSurat,
          "Alamat Tujuan": s.alamatTujuan,
          Perihal: s.perihal,
        }));

        const ws = XLSX.utils.json_to_sheet(rows, {
          header: ["Tanggal", "Nomor Surat", "Alamat Tujuan", "Perihal"],
        });
        XLSX.utils.book_append_sheet(wb, ws, `Buku ${group.buku.kode}`);
      });
    } else {
      // Surat Masuk tetap satu sheet
      const filtered = dummySuratMasuk.filter((s) =>
        s.tanggal.startsWith(tahun),
      );

      if (filtered.length === 0) {
        toast({
          title: "Kosong",
          description: "Tidak ada data untuk di-export",
          variant: "destructive",
        });
        return;
      }

      const rows = filtered.map((s) => ({
        Tanggal: s.tanggal,
        "Nomor Surat": s.nomorSurat,
        "Surat Dari": s.suratDari,
        Perihal: s.perihal,
      }));

      const ws = XLSX.utils.json_to_sheet(rows, {
        header: ["Tanggal", "Nomor Surat", "Surat Dari", "Perihal"],
      });
      XLSX.utils.book_append_sheet(wb, ws, "Surat Masuk");
    }

    XLSX.writeFile(wb, `surat_${jenis}_${tahun}.xlsx`);
    toast({
      title: "Berhasil",
      description: `File surat_${jenis}_${tahun}.xlsx berhasil di-download`,
    });
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
        <FileSpreadsheet size={24} /> Export Excel
      </h1>
      <div className="bg-card rounded-xl p-8 shadow-sm border border-border max-w-xl space-y-6">
        <div>
          <label className="text-sm font-medium text-foreground mb-2 block">
            Jenis Surat
          </label>
          <div className="flex gap-3">
            <button
              onClick={() => setJenis("keluar")}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                jenis === "keluar"
                  ? "bg-navy text-primary-foreground"
                  : "bg-muted text-foreground"
              }`}
            >
              Surat Keluar
            </button>
            <button
              onClick={() => setJenis("masuk")}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                jenis === "masuk"
                  ? "bg-navy text-primary-foreground"
                  : "bg-muted text-foreground"
              }`}
            >
              Surat Masuk
            </button>
          </div>
        </div>
        <div>
          <label className="text-sm font-medium text-foreground mb-2 block">
            Tahun
          </label>
          <select
            value={tahun}
            onChange={(e) => setTahun(e.target.value)}
            className="h-10 rounded-md border border-input bg-background px-3 text-sm w-full"
          >
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>
        <div>
          <button
            onClick={handleExport}
            className="w-full bg-navy text-primary-foreground h-11 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-navy-light transition-colors"
          >
            <Download size={18} /> Export ke Excel
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExportPage;
