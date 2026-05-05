import { useCallback, useEffect, useState } from "react";
import { Search, Trash2, X } from "lucide-react";
import { apiClient } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { formatDateToDmy } from "@/lib/date";
import { Input } from "@/components/ui/input";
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

type BukuTamuItem = {
  id: number;
  nama_lengkap: string;
  alamat: string;
  keperluan: string;
  keperluan_lainnya: string | null;
  program: string;
  program_lainnya: string | null;
  nama_petugas: string;
  no_handphone: string;
  created_at: string;
  updated_at: string;
};

const TABLE_COLUMNS = [
  { key: "nama_lengkap", label: "Nama Lengkap" },
  { key: "alamat", label: "Alamat" },
  { key: "keperluan_display", label: "Keperluan" },
  { key: "program_display", label: "Program" },
  { key: "nama_petugas", label: "Nama Petugas" },
  { key: "no_handphone", label: "No. Handphone" },
  { key: "created_at", label: "Waktu Input", type: "date" },
] as const;

const getDisplayValue = (item: BukuTamuItem, key: string) => {
  if (key === "keperluan_display") {
    return item.keperluan === "Lainnya"
      ? item.keperluan_lainnya || "Lainnya"
      : item.keperluan;
  }

  if (key === "program_display") {
    return item.program === "Lainnya"
      ? item.program_lainnya || "Lainnya"
      : item.program;
  }

  return item[key as keyof BukuTamuItem];
};

const BukuTamuPage = () => {
  const [data, setData] = useState<BukuTamuItem[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const { toast } = useToast();

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiClient.get<BukuTamuItem[]>("/api/buku-tamu");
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

  const handleDelete = async (id: number) => {
    setActionLoading(true);
    try {
      await apiClient.delete(`/api/buku-tamu/${id}`);
      toast({
        title: "Berhasil dihapus",
        description: "Data buku tamu telah dihapus.",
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
  }, [searchQuery]);

  const normalizedSearch = searchQuery.trim().toLowerCase();
  const filtered = data.filter((item) => {
    const target = [
      item.nama_lengkap,
      item.nama_petugas,
      item.no_handphone,
      item.keperluan,
      item.keperluan_lainnya || "",
      item.program,
      item.program_lainnya || "",
    ]
      .join(" ")
      .toLowerCase();

    return target.includes(normalizedSearch);
  });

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
          <h1 className="text-2xl font-bold text-foreground">Data Buku Tamu</h1>
          <p className="text-sm text-muted-foreground">
            Halaman ini menampilkan seluruh data pengunjung yang mengisi buku tamu online.
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-gradient-to-r from-background to-muted/30 p-4 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-foreground">Pencarian Buku Tamu</p>
            <p className="text-xs text-muted-foreground">
              Cari berdasarkan nama tamu, petugas, nomor handphone, keperluan, atau program.
            </p>
          </div>
          <div className="flex w-full items-center gap-2 rounded-xl border border-border bg-background px-3 shadow-sm sm:max-w-md">
            <Search size={16} className="text-muted-foreground" />
            <Input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari data buku tamu..."
              className="border-0 bg-transparent px-0 shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="rounded-full p-1 text-muted-foreground transition hover:bg-muted hover:text-foreground"
                aria-label="Hapus pencarian buku tamu"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Menampilkan <span className="font-semibold text-foreground">{totalItems}</span> data
          {searchQuery ? ` untuk "${searchQuery}"` : ""}.
        </p>
      </div>

      <div className="bg-card rounded-xl shadow-sm border border-border overflow-hidden">
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[1500px] text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left px-6 py-5 font-medium text-muted-foreground">NO</th>
                {TABLE_COLUMNS.map((col) => (
                  <th key={col.key} className="text-left px-6 py-5 font-medium text-muted-foreground whitespace-nowrap">
                    {col.label}
                  </th>
                ))}
                <th className="text-right px-6 py-5 font-medium text-muted-foreground whitespace-nowrap">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.length === 0 && !loading ? (
                <tr>
                  <td colSpan={TABLE_COLUMNS.length + 2} className="p-6 text-center text-sm text-muted-foreground">
                    Tidak ada data buku tamu.
                  </td>
                </tr>
              ) : (
                paginatedData.map((item, index) => (
                  <tr key={item.id} className="border-b border-border hover:bg-muted/30">
                    <td className="px-6 py-6 font-medium text-foreground align-top">{startIndex + index + 1}</td>
                    {TABLE_COLUMNS.map((col) => (
                      <td key={col.key} className="px-6 py-6 text-muted-foreground align-top">
                        {col.type === "date" ? (
                          <span className="font-medium text-navy">{formatDateToDmy(getDisplayValue(item, col.key) as string)}</span>
                        ) : (
                          <span className="block max-w-xs whitespace-pre-wrap break-words">
                            {String(getDisplayValue(item, col.key) || "-")}
                          </span>
                        )}
                      </td>
                    ))}
                    <td className="px-6 py-6 text-right align-top whitespace-nowrap">
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <button
                            className="p-1.5 rounded hover:bg-destructive/10 text-destructive"
                            disabled={actionLoading}
                            title="Hapus Data"
                          >
                            <Trash2 size={16} />
                          </button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Hapus Data Buku Tamu?</AlertDialogTitle>
                            <AlertDialogDescription>
                              Data tamu ini akan dihapus secara permanen.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Batal</AlertDialogCancel>
                            <AlertDialogAction onClick={() => handleDelete(item.id)}>Hapus</AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="p-4 border-t border-border bg-muted/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-muted-foreground">
            Menampilkan <span className="font-medium">{totalItems === 0 ? 0 : startIndex + 1}</span> sampai{" "}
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

export default BukuTamuPage;
