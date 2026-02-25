import { useState, useEffect } from "react";
import { Download, FileSpreadsheet } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import * as XLSX from "xlsx";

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

const ExportPage = () => {
  const [jenis, setJenis] = useState<"keluar" | "masuk">("keluar");
  const [tahun, setTahun] = useState("2026");
  const [suratMasuk, setSuratMasuk] = useState<SuratMasuk[]>([]);
  const [suratKeluar, setSuratKeluar] = useState<SuratKeluar[]>([]);
  const [bukuSurat, setBukuSurat] = useState<BukuSurat[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const API_MASUK = "http://localhost:5000/api/surat-masuk";
  const API_KELUAR = "http://localhost:5000/api/surat-keluar";
  const API_BUKU = "http://localhost:5000/api/bukusurat";

  // Fetch data from database
  const fetchData = async () => {
    try {
      setLoading(true);
      const [resMasuk, resKeluar, resBuku] = await Promise.all([
        fetch(API_MASUK),
        fetch(API_KELUAR),
        fetch(API_BUKU),
      ]);

      const dataMasuk = await resMasuk.json();
      const dataKeluar = await resKeluar.json();
      const dataBuku = await resBuku.json();

      setSuratMasuk(dataMasuk);
      setSuratKeluar(dataKeluar);
      setBukuSurat(dataBuku);
    } catch (error) {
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

  // Get unique years from all data
  const years = Array.from(
    new Set([
      ...suratKeluar
        .map((s) => s.tanggal?.slice(0, 4))
        .filter((y) => y),
      ...suratMasuk
        .map((s) => s.tanggal?.slice(0, 4))
        .filter((y) => y),
    ]),
  )
    .sort()
    .reverse() as string[];

  const handleExport = () => {
    const wb = XLSX.utils.book_new();

    if (jenis === "keluar") {
      const filtered = suratKeluar.filter((s) =>
        s.tanggal?.startsWith(tahun),
      );

      if (filtered.length === 0) {
        toast({
          title: "Kosong",
          description: "Tidak ada data untuk di-export",
          variant: "destructive",
        });
        return;
      }

      // Group by bukuId - properly match buku_id with buku id
      const bukuGroups = bukuSurat
        .map((b) => {
          const data = filtered.filter((s) => {
            // Handle both numeric and string comparisons
            const bukuId = s.buku_id !== undefined ? s.buku_id : (s as any).bukuId;
            return String(bukuId) === String(b.id);
          });
          return {
            buku: b,
            data: data,
          };
        })
        .filter((g) => g.data.length > 0);

      // Always create sheets for each buku group
      if (bukuGroups.length > 0) {
        bukuGroups.forEach((group) => {
          const rows = group.data.map((s) => {
            // Handle both snake_case and camelCase field names
            const nomorSurat = s.nomor_surat || (s as any).nomorSurat || "";
            const alamatTujuan = s.alamat_tujuan || (s as any).alamatTujuan || "";
            return {
              Tanggal: s.tanggal?.slice(0, 10) || "",
              "Nomor Surat": nomorSurat,
              "Alamat Tujuan": alamatTujuan,
              Perihal: s.perihal,
            };
          });

          const ws = XLSX.utils.json_to_sheet(rows, {
            header: ["Tanggal", "Nomor Surat", "Alamat Tujuan", "Perihal"],
          });
          XLSX.utils.book_append_sheet(
            wb,
            ws,
            `${group.buku.kode}`.slice(0, 31), // Use buku code as sheet name, max 31 chars
          );
        });
      } else {
        // Fallback: if no groups matched, create single sheet with all data
        const rows = filtered.map((s) => {
          const nomorSurat = s.nomor_surat || (s as any).nomorSurat || "";
          const alamatTujuan = s.alamat_tujuan || (s as any).alamatTujuan || "";
          return {
            Tanggal: s.tanggal?.slice(0, 10) || "",
            "Nomor Surat": nomorSurat,
            "Alamat Tujuan": alamatTujuan,
            Perihal: s.perihal,
          };
        });

        const ws = XLSX.utils.json_to_sheet(rows, {
          header: ["Tanggal", "Nomor Surat", "Alamat Tujuan", "Perihal"],
        });
        XLSX.utils.book_append_sheet(wb, ws, "Surat Keluar");
      }
    } else {
      // Surat Masuk tetap satu sheet
      const filtered = suratMasuk.filter((s) =>
        s.tanggal?.startsWith(tahun),
      );

      if (filtered.length === 0) {
        toast({
          title: "Kosong",
          description: "Tidak ada data untuk di-export",
          variant: "destructive",
        });
        return;
      }

      const rows = filtered.map((s) => {
        // Handle both snake_case and camelCase field names
        const suratDari = s.surat_dari || (s as any).suratDari || "";
        return {
          Tanggal: s.tanggal?.slice(0, 10) || "",
          "Nomor Surat": s.nomor_surat || (s as any).nomorSurat || "",
          "Surat Dari": suratDari,
          Perihal: s.perihal,
        };
      });

      const ws = XLSX.utils.json_to_sheet(rows, {
        header: ["Tanggal", "Nomor Surat", "Surat Dari", "Perihal"],
      });
      XLSX.utils.book_append_sheet(wb, ws, "Surat Masuk");
    }

    try {
      XLSX.writeFile(wb, `surat_${jenis}_${tahun}.xlsx`);
      toast({
        title: "Berhasil",
        description: `File surat_${jenis}_${tahun}.xlsx berhasil di-download`,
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
        <div>
          <button
            onClick={handleExport}
            disabled={loading}
            className="w-full bg-navy text-primary-foreground h-11 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-navy-light transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download size={18} /> {loading ? "Memuat data..." : "Export ke Excel"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExportPage;
