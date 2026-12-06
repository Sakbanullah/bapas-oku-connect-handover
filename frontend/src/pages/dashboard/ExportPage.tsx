import { useState, useEffect } from "react";
import {
  Download,
  FileSpreadsheet,
  Mail,
  MailOpen,
  Calendar,
  Database,
  TrendingUp,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiClient as axios } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import * as ExcelJS from "exceljs";

interface SuratMasuk {
  id: string | number;
  tanggal: string;
  nomor_surat: string;
  surat_dari: string;
  perihal: string;
}

interface SuratKeluar {
  id: string | number;
  tanggal: string;
  nomor_surat: string;
  buku_id: number;
  alamat_tujuan: string;
  perihal: string;
}

interface BukuSurat {
  id: number;
  kode: string;
  nama: string;
}

const addSheet = (wb: ExcelJS.Workbook, name: string, rows: Record<string, any>[]) => {
  const ws = wb.addWorksheet(name);
  ws.columns = Object.keys(rows[0] || {}).map((k) => ({ header: k, key: k, width: 25 }));
  ws.addRows(rows);
};

const ExportPage = () => {
  const [jenis, setJenis] = useState<"keluar" | "masuk">("keluar");
  const [tahun, setTahun] = useState("2026");
  const [suratMasuk, setSuratMasuk] = useState<SuratMasuk[]>([]);
  const [suratKeluar, setSuratKeluar] = useState<SuratKeluar[]>([]);
  const [bukuSurat, setBukuSurat] = useState<BukuSurat[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const { user } = useAuth();

  const fetchData = async () => {
    try {
      setLoading(true);
      const [resMasuk, resKeluar, resBuku] = await Promise.all([
        fetch("/api/surat-masuk"),
        fetch("/api/surat-keluar"),
        fetch("/api/bukusurat"),
      ]);
      setSuratMasuk(await resMasuk.json());
      setSuratKeluar(await resKeluar.json());
      setBukuSurat(await resBuku.json());
    } catch {
      toast({
        title: "Error",
        description: "Gagal mengambil data dari database",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const years = Array.from(
    new Set([
      ...suratKeluar.map((s) => s.tanggal?.slice(0, 4)).filter(Boolean),
      ...suratMasuk.map((s) => s.tanggal?.slice(0, 4)).filter(Boolean),
    ]),
  )
    .sort()
    .reverse() as string[];

  const keluarCountForYear = suratKeluar.filter((s) =>
    s.tanggal?.startsWith(tahun),
  ).length;
  const masukCountForYear = suratMasuk.filter((s) =>
    s.tanggal?.startsWith(tahun),
  ).length;

  const handleExport = async () => {
    const wb = new ExcelJS.Workbook();
    let exportedCount = 0;

    if (jenis === "keluar") {
      const filtered = suratKeluar.filter((s) => s.tanggal?.startsWith(tahun));
      if (filtered.length === 0) {
        toast({
          title: "Kosong",
          description: "Tidak ada data untuk di-export",
          variant: "destructive",
        });
        return;
      }
      exportedCount = filtered.length;
      const bukuGroups = bukuSurat
        .map((b) => {
          const data = filtered.filter((s) => {
            const bukuId =
              s.buku_id !== undefined ? s.buku_id : (s as any).bukuId;
            return String(bukuId) === String(b.id);
          });
          return { buku: b, data };
        })
        .filter((g) => g.data.length > 0);

      if (bukuGroups.length > 0) {
        bukuGroups.forEach((group) => {
          const rows = group.data.map((s) => ({
            Tanggal: s.tanggal?.slice(0, 10) || "",
            "Nomor Surat": s.nomor_surat || (s as any).nomorSurat || "",
            "Alamat Tujuan": s.alamat_tujuan || (s as any).alamatTujuan || "",
            Perihal: s.perihal,
          }));
          addSheet(wb, `${group.buku.kode}`.slice(0, 31), rows);
        });
      } else {
        const rows = filtered.map((s) => ({
          Tanggal: s.tanggal?.slice(0, 10) || "",
          "Nomor Surat": s.nomor_surat || (s as any).nomorSurat || "",
          "Alamat Tujuan": s.alamat_tujuan || (s as any).alamatTujuan || "",
          Perihal: s.perihal,
        }));
        addSheet(wb, "Surat Keluar", rows);
      }
    } else {
      const filtered = suratMasuk.filter((s) => s.tanggal?.startsWith(tahun));
      if (filtered.length === 0) {
        toast({
          title: "Kosong",
          description: "Tidak ada data untuk di-export",
          variant: "destructive",
        });
        return;
      }
      exportedCount = filtered.length;
      const rows = filtered.map((s) => ({
        Tanggal: s.tanggal?.slice(0, 10) || "",
        "Nomor Surat": s.nomor_surat || (s as any).nomorSurat || "",
        "Surat Dari": s.surat_dari || (s as any).suratDari || "",
        Perihal: s.perihal,
      }));
      addSheet(wb, "Surat Masuk", rows);
    }

    try {
      const buffer = await wb.xlsx.writeBuffer();
      const url = URL.createObjectURL(
        new Blob([buffer], {
          type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        }),
      );
      const link = document.createElement("a");
      link.href = url;
      link.download = `surat_${jenis}_${tahun}.xlsx`;
      link.click();
      URL.revokeObjectURL(url);
      toast({
        title: "Berhasil! 🎉",
        description: `File surat_${jenis}_${tahun}.xlsx berhasil diunduh`,
      });
      void axios.post("/api/activity-logs", {
        userName: user?.name || user?.username || "System",
        action: "EXPORT",
        module: "EXPORT",
        description: `Export ${jenis === "keluar" ? "Surat Keluar" : "Surat Masuk"} tahun ${tahun} (${exportedCount} data)`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: `Gagal membuat file: ${error instanceof Error ? error.message : "Unknown error"}`,
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <div className="p-2 bg-navy/10 rounded-lg">
            <FileSpreadsheet size={22} className="text-navy" />
          </div>
          Export Data
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Ekspor data surat ke format Excel (.xlsx)
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-card border border-border rounded-xl p-4 flex items-center gap-4">
          <div className="p-3 bg-blue-500/10 rounded-lg shrink-0">
            <Database size={20} className="text-blue-500" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Total Surat Keluar</p>
            <p className="text-xl font-bold text-foreground">
              {suratKeluar.length}
            </p>
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-4 flex items-center gap-4">
          <div className="p-3 bg-emerald-500/10 rounded-lg shrink-0">
            <MailOpen size={20} className="text-emerald-500" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Total Surat Masuk</p>
            <p className="text-xl font-bold text-foreground">
              {suratMasuk.length}
            </p>
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-4 flex items-center gap-4">
          <div className="p-3 bg-amber-500/10 rounded-lg shrink-0">
            <TrendingUp size={20} className="text-amber-500" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Data Tahun {tahun}</p>
            <p className="text-xl font-bold text-foreground">
              {keluarCountForYear + masukCountForYear}
            </p>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Export Form */}
        <div className="bg-card border border-border rounded-xl overflow-hidden">
          <div className="p-5 border-b border-border bg-muted/30">
            <h2 className="font-semibold text-foreground text-sm">
              Konfigurasi Export
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              Pilih jenis dan tahun data
            </p>
          </div>
          <div className="p-5 space-y-5">
            {/* Jenis Surat Selector */}
            <div>
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 block">
                Jenis Surat
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setJenis("keluar")}
                  className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 text-sm font-medium transition-all duration-200 ${
                    jenis === "keluar"
                      ? "border-navy bg-navy/5 text-navy shadow-sm"
                      : "border-border bg-background text-muted-foreground hover:border-navy/40 hover:text-foreground"
                  }`}
                >
                  <Mail
                    size={22}
                    className={
                      jenis === "keluar" ? "text-navy" : "text-muted-foreground"
                    }
                  />
                  <span>Surat Keluar</span>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full font-normal ${jenis === "keluar" ? "bg-navy/10 text-navy" : "bg-muted text-muted-foreground"}`}
                  >
                    {keluarCountForYear} data
                  </span>
                </button>
                <button
                  onClick={() => setJenis("masuk")}
                  className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 text-sm font-medium transition-all duration-200 ${
                    jenis === "masuk"
                      ? "border-navy bg-navy/5 text-navy shadow-sm"
                      : "border-border bg-background text-muted-foreground hover:border-navy/40 hover:text-foreground"
                  }`}
                >
                  <MailOpen
                    size={22}
                    className={
                      jenis === "masuk" ? "text-navy" : "text-muted-foreground"
                    }
                  />
                  <span>Surat Masuk</span>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full font-normal ${jenis === "masuk" ? "bg-navy/10 text-navy" : "bg-muted text-muted-foreground"}`}
                  >
                    {masukCountForYear} data
                  </span>
                </button>
              </div>
            </div>

            {/* Tahun Selector */}
            <div>
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 block">
                Tahun
              </label>
              <div className="relative">
                <Calendar
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
                />
                <select
                  value={tahun}
                  onChange={(e) => setTahun(e.target.value)}
                  className="h-10 w-full rounded-lg border border-input bg-background pl-9 pr-4 text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-navy/20"
                >
                  {years.length > 0 ? (
                    years.map((y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    ))
                  ) : (
                    <option value="2026">2026</option>
                  )}
                </select>
              </div>
            </div>

            {/* Export Button */}
            <button
              onClick={handleExport}
              disabled={loading}
              className="w-full h-12 bg-navy text-primary-foreground rounded-xl font-semibold flex items-center justify-center gap-2.5 hover:bg-navy-light active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm shadow-navy/20"
            >
              <Download size={18} />
              {loading
                ? "Memuat data..."
                : `Export ${jenis === "keluar" ? "Surat Keluar" : "Surat Masuk"} ${tahun}`}
            </button>
          </div>
        </div>

        {/* Info Panel */}
        <div className="space-y-4">
          <div className="bg-card border border-border rounded-xl p-5">
            <h3 className="font-semibold text-sm text-foreground mb-3">
              Informasi File Export
            </h3>
            <div className="space-y-3">
              {[
                "File akan diunduh dalam format .xlsx (Microsoft Excel)",
                "Surat keluar akan dikelompokkan berdasarkan Buku Surat di masing-masing sheet",
                "Data yang diexport adalah seluruh data pada tahun yang dipilih",
              ].map((info, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-navy mt-2 shrink-0" />
                  <p className="text-sm text-muted-foreground">{info}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-card border border-border rounded-xl p-5">
            <h3 className="font-semibold text-sm text-foreground mb-3">
              Ringkasan Tahun {tahun}
            </h3>
            <div className="space-y-0.5">
              <div className="flex items-center justify-between py-2.5 border-b border-border/50">
                <span className="text-sm text-muted-foreground flex items-center gap-2">
                  <Mail size={14} /> Surat Keluar
                </span>
                <span className="text-sm font-bold text-foreground">
                  {keluarCountForYear}{" "}
                  <span className="font-normal text-muted-foreground">
                    surat
                  </span>
                </span>
              </div>
              <div className="flex items-center justify-between py-2.5 border-b border-border/50">
                <span className="text-sm text-muted-foreground flex items-center gap-2">
                  <MailOpen size={14} /> Surat Masuk
                </span>
                <span className="text-sm font-bold text-foreground">
                  {masukCountForYear}{" "}
                  <span className="font-normal text-muted-foreground">
                    surat
                  </span>
                </span>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <span className="text-sm font-semibold text-foreground">
                  Total
                </span>
                <span className="text-sm font-bold text-navy">
                  {keluarCountForYear + masukCountForYear} surat
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExportPage;
