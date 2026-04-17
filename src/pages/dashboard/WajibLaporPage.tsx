import { useCallback, useEffect, useState } from "react";
import { apiClient } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { Search, Trash2, X, CheckCircle } from "lucide-react";
import { formatDateToDmy } from "@/lib/date";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";

type WajibLaporItem = {
  id: number;
  nama_lengkap: string;
  kategori_klien: string;
  jenis_kelamin: string;
  nomor_sk: string;
  tempat_bimbingan: string;
  status_klien: string;
  alamat_domisili: string;
  nomor_hp_klien: string;
  nomor_hp_penjamin: string;
  nama_pk: string;
  pertanyaan_keluhan: string;
  created_at: string;
};

const TABLE_COLUMNS = [
  { key: "nama_lengkap", label: "Nama Lengkap" },
  { key: "kategori_klien", label: "Kategori", type: "badge" },
  { key: "jenis_kelamin", label: "Jenis Kelamin" },
  { key: "nomor_sk", label: "Nomor SK" },
  { key: "status_klien", label: "Status Klien" },
  { key: "tempat_bimbingan", label: "Lokasi Bimbingan" },
  { key: "nomor_hp_klien", label: "No. HP Klien" },
  { key: "nomor_hp_penjamin", label: "No. HP Penjamin" },
  { key: "nama_pk", label: "Pembimbing Kemasyarakatan" },
  { key: "alamat_domisili", label: "Alamat Domisili" },
  { key: "pertanyaan_keluhan", label: "Pertanyaan/Keluhan" },
  { key: "created_at", label: "Waktu Lapor", type: "date" },
] as const;

const WajibLaporPage = () => {
  const [data, setData] = useState<WajibLaporItem[]>([]);
  const [filter, setFilter] = useState<"ALL" | "BKD" | "BKA">("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const { toast } = useToast();

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiClient.get<WajibLaporItem[]>("/api/wajib-lapor");
      setData(res.data);
    } catch (error) {
      toast({
        title: "Gagal memuat data",
        description: "Silakan coba lagi nanti.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, [toast]);

  const handleAcc = async (id: number) => {
    setActionLoading(true);
    try {
      await apiClient.post(`/api/wajib-lapor/acc/${id}`);
      toast({
        title: "Laporan Disetujui",
        description: "Data telah dipindahkan ke histori klien.",
      });
      await fetchData();
    } catch (error: any) {
      toast({
        title: "Gagal menyetujui",
        description: error.response?.data?.message || "Silakan coba lagi.",
        variant: "destructive",
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    setActionLoading(true);
    try {
      await apiClient.delete(`/api/wajib-lapor/${id}`);
      toast({
        title: "Berhasil dihapus",
        description: "Data wajib lapor telah dihapus.",
      });
      await fetchData();
    } catch (error) {
      toast({
        title: "Gagal menghapus",
        description: "Silakan coba lagi.",
        variant: "destructive",
      });
    } finally {
      setActionLoading(false);
    }
  };

  useEffect(() => {
    void fetchData();
  }, [fetchData]);

  useEffect(() => {
    setCurrentPage(1);
  }, [filter, searchQuery]);

  const normalizedSearch = searchQuery.trim().toLowerCase();
  const filtered = data
    .filter((item) => {
      if (filter === "ALL") return true;
      return item.kategori_klien === filter;
    })
    .filter((item) =>
      item.nama_lengkap.toLowerCase().includes(normalizedSearch)
    );

  const totalItems = filtered.length;
  const isShowAll = itemsPerPage === -1;
  const totalPages = isShowAll ? 1 : Math.ceil(totalItems / itemsPerPage);
  const startIndex = isShowAll ? 0 : (currentPage - 1) * itemsPerPage;
  const paginatedData = isShowAll
    ? filtered
    : filtered.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold text-foreground">Kelola Wajib Lapor Klien</h1>
          <p className="text-sm text-muted-foreground">
            Berikut adalah daftar klien yang telah melakukan wajib lapor secara online.
          </p>
        </div>
      </div>

      <div className="flex gap-2">
        {(["ALL", "BKD", "BKA"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === f
                ? "bg-navy text-primary-foreground"
                : "bg-muted text-foreground hover:bg-muted/80"
            }`}
          >
            {f === "ALL" ? "Semua" : f}
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-border bg-gradient-to-r from-background to-muted/30 p-4 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-foreground">
              Pencarian Laporan
            </p>
            <p className="text-xs text-muted-foreground">
              Gunakan nama klien untuk mempersempit data yang tampil.
            </p>
          </div>
          <div className="flex w-full items-center gap-2 rounded-xl border border-border bg-background px-3 shadow-sm sm:max-w-md">
            <Search size={16} className="text-muted-foreground" />
            <Input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama klien..."
              className="border-0 bg-transparent px-0 shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="rounded-full p-1 text-muted-foreground transition hover:bg-muted hover:text-foreground"
                aria-label="Hapus pencarian klien"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Menampilkan{" "}
          <span className="font-semibold text-foreground">{totalItems}</span>{" "}
          laporan{searchQuery ? ` untuk "${searchQuery}"` : ""}.
        </p>
      </div>

      <div className="bg-card rounded-xl shadow-sm border border-border overflow-hidden">
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[2000px] text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left px-6 py-5 font-medium text-muted-foreground">
                  NO
                </th>
                {TABLE_COLUMNS.map((col) => (
                  <th key={col.key} className="text-left px-6 py-5 font-medium text-muted-foreground whitespace-nowrap">
                    {col.label}
                  </th>
                ))}
                <th className="text-right px-6 py-5 font-medium text-muted-foreground whitespace-nowrap">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.length === 0 && !loading ? (
                <tr>
                  <td colSpan={TABLE_COLUMNS.length + 2} className="p-6 text-center text-sm text-muted-foreground">
                    Tidak ada data wajib lapor.
                  </td>
                </tr>
              ) : (
                paginatedData.map((item, index) => (
                  <tr key={item.id} className="border-b border-border hover:bg-muted/30">
                    <td className="px-6 py-6 font-medium text-foreground align-top">{startIndex + index + 1}</td>
                    {TABLE_COLUMNS.map((col) => (
                      <td key={col.key} className="px-6 py-6 text-muted-foreground align-top">
                        {col.key === "kategori_klien" ? (
                          <span
                            className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                              item.kategori_klien === "BKD"
                                ? "bg-navy/10 text-navy"
                                : "bg-gold/20 text-gold"
                            }`}
                          >
                            {item.kategori_klien || "BKD"}
                          </span>
                        ) : col.key === "jenis_kelamin" ? (
                          <span className="font-medium text-foreground">
                            {item.jenis_kelamin === "L" ? "Laki-laki" : item.jenis_kelamin === "P" ? "Perempuan" : item.jenis_kelamin}
                          </span>
                        ) : col.key === "created_at" ? (
                          <span className="text-navy font-semibold">{formatDateToDmy(item[col.key])}</span>
                        ) : (
                          <span className="block max-w-xs">{item[col.key as keyof WajibLaporItem] || "-"}</span>
                        )}
                      </td>
                    ))}
                    <td className="px-6 py-6 text-right align-top whitespace-nowrap">
                      <div className="flex justify-end gap-2">
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <button
                              className="p-1.5 rounded hover:bg-green-50 text-green-600"
                              disabled={actionLoading}
                              title="Setujui Laporan"
                            >
                              <CheckCircle size={18} />
                            </button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Setujui Wajib Lapor?</AlertDialogTitle>
                              <AlertDialogDescription>
                                Laporan ini akan dipindahkan ke histori klien dan akan tercatat sebagai satu kali wajib lapor.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Batal</AlertDialogCancel>
                              <AlertDialogAction onClick={() => handleAcc(item.id)}>Setujui</AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>

                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <button className="p-1.5 rounded hover:bg-destructive/10 text-destructive" disabled={actionLoading} title="Hapus Laporan">
                              <Trash2 size={16} />
                            </button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Hapus Data?</AlertDialogTitle>
                              <AlertDialogDescription>Data akan dihapus secara permanen.</AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Batal</AlertDialogCancel>
                              <AlertDialogAction onClick={() => handleDelete(item.id)}>Hapus</AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="p-4 border-t border-border bg-muted/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-muted-foreground">
            Menampilkan{" "}
            <span className="font-medium">
              {totalItems === 0 ? 0 : startIndex + 1}
            </span>{" "}
            sampai{" "}
            <span className="font-medium">
              {isShowAll ? totalItems : Math.min(startIndex + itemsPerPage, totalItems)}
            </span>{" "}
            dari <span className="font-medium">{totalItems}</span> data
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <label className="text-xs text-muted-foreground font-medium whitespace-nowrap">Tampilkan:</label>
              <select
                value={itemsPerPage}
                onChange={(e) => {
                  setItemsPerPage(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="h-8 rounded-md border border-input bg-background px-2 text-[11px] font-medium"
              >
                <option value={10}>10 Baris</option>
                <option value={20}>20 Baris</option>
                <option value={50}>50 Baris</option>
                <option value={-1}>Semua</option>
              </select>
            </div>

            {!isShowAll && totalPages > 1 && (
              <div className="flex items-center gap-1">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="px-2 py-1 text-xs font-medium rounded border border-border bg-background hover:bg-muted disabled:opacity-50 transition-colors"
                >
                  Prev
                </button>
                <div className="px-3 text-xs font-bold text-navy">
                  {currentPage} / {totalPages}
                </div>
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="px-2 py-1 text-xs font-medium rounded border border-border bg-background hover:bg-muted disabled:opacity-50 transition-colors"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WajibLaporPage;
