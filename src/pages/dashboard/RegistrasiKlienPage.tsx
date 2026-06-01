import { useCallback, useEffect, useState } from "react";
import { apiClient } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle, Search, X, XCircle } from "lucide-react";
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
import ImageLightbox from "@/components/dashboard/ImageLightbox";
import { Input } from "@/components/ui/input";

type RegistrasiItem = {
  id: number;
  email: string;
  tanggal_diterima: string;
  nama_lengkap: string;
  residivis: string;
  tempat_lahir: string;
  tanggal_lahir: string;
  pendidikan: string;
  pekerjaan_semula: string;
  status_perkawinan: string;
  kewarganegaraan: string;
  pekerjaan_terakhir: string;
  tinggi_badan: string;
  berat_badan: string;
  kategori_klien: string;
  jenis_kelamin: string;
  agama: string;
  alamat_lengkap: string;
  nomor_hp_klien: string;
  nama_ayah: string;
  tanggal_lahir_ayah: string;
  pekerjaan_ayah: string;
  tempat_tinggal_ayah: string;
  nama_ibu: string;
  tanggal_lahir_ibu: string;
  pekerjaan_ibu: string;
  tempat_tinggal_ibu: string;
  nama_pasangan: string;
  tanggal_lahir_pasangan: string;
  asal_pasangan: string;
  nama_anak: string;
  nomor_hp_penjamin: string;
  nomor_register: string;
  nomor_sk: string;
  tanggal_sk: string;
  upt_asal: string;
  masa_pembimbingan: string;
  tanggal_pembimbingan_awal: string;
  tanggal_pembimbingan_lanjutan: string;
  tanggal_pembimbingan_akhir: string;
  perkara: string;
  masa_pidana: string;
  tanggal_ditahan: string;
  dua_per_tiga_mp: string;
  ekspirasi: string;
  jenis_laporan: string;
  nama_pk: string;
  foto_tampak_depan: string | null;
  foto_tampak_kanan: string | null;
  foto_tampak_kiri: string | null;
  foto_ciri_khusus: string | null;
  foto_cacat_tubuh: string | null;
  keterangan_lain: string;
  created_at: string;
  updated_at: string;
};

type RegistrasiKategoriFilter = "ALL" | "BKD" | "BKA";

const TABLE_COLUMNS = [
  { key: "email", label: "Email" },
  { key: "tanggal_diterima", label: "Tanggal Diterima", type: "date" },
  { key: "nama_lengkap", label: "Nama Lengkap" },
  { key: "kategori_klien", label: "Kategori", type: "badge" },
  { key: "residivis", label: "Residivis" },
  { key: "tempat_lahir", label: "Tempat Lahir" },
  { key: "tanggal_lahir", label: "Tanggal Lahir", type: "date" },
  { key: "pendidikan", label: "Pendidikan" },
  { key: "pekerjaan_semula", label: "Pekerjaan Semula" },
  { key: "status_perkawinan", label: "Status Perkawinan" },
  { key: "kewarganegaraan", label: "Kewarganegaraan" },
  { key: "pekerjaan_terakhir", label: "Pekerjaan Terakhir" },
  { key: "tinggi_badan", label: "Tinggi Badan" },
  { key: "berat_badan", label: "Berat Badan" },
  { key: "jenis_kelamin", label: "JK" },
  { key: "agama", label: "Agama" },
  { key: "alamat_lengkap", label: "Alamat Lengkap" },
  { key: "nomor_hp_klien", label: "HP Klien" },
  { key: "nama_ayah", label: "Nama Ayah" },
  { key: "tanggal_lahir_ayah", label: "Tanggal Lahir Ayah", type: "date" },
  { key: "pekerjaan_ayah", label: "Pekerjaan Ayah" },
  { key: "tempat_tinggal_ayah", label: "Tempat Tinggal Ayah" },
  { key: "nama_ibu", label: "Nama Ibu" },
  { key: "tanggal_lahir_ibu", label: "Tanggal Lahir Ibu", type: "date" },
  { key: "pekerjaan_ibu", label: "Pekerjaan Ibu" },
  { key: "tempat_tinggal_ibu", label: "Tempat Tinggal Ibu" },
  { key: "nama_pasangan", label: "Nama Istri / Suami" },
  { key: "tanggal_lahir_pasangan", label: "Tanggal Lahir Istri / Suami", type: "date" },
  { key: "asal_pasangan", label: "Asal Istri / Suami" },
  { key: "nama_anak", label: "Nama Anak-anak" },
  { key: "nomor_hp_penjamin", label: "HP Penjamin" },
  { key: "nomor_register", label: "Nomor Register" },
  { key: "nomor_sk", label: "Nomor SK" },
  { key: "tanggal_sk", label: "Tanggal SK", type: "date" },
  { key: "upt_asal", label: "UPT Asal" },
  { key: "masa_pembimbingan", label: "Masa Bimbingan" },
  { key: "perkara", label: "Perkara" },
  { key: "masa_pidana", label: "Masa Pidana" },
  { key: "tanggal_ditahan", label: "Tanggal Ditahan", type: "date" },
  { key: "dua_per_tiga_mp", label: "2/3 MP" },
  { key: "ekspirasi", label: "Ekspirasi", type: "date" },
  { key: "jenis_laporan", label: "Jenis Laporan" },
  { key: "nama_pk", label: "Nama PK" },
  { key: "foto_tampak_depan", label: "Foto Depan", type: "image" },
  { key: "foto_tampak_kanan", label: "Foto Kanan", type: "image" },
  { key: "foto_tampak_kiri", label: "Foto Kiri", type: "image" },
  { key: "foto_ciri_khusus", label: "Foto Ciri Khusus", type: "image" },
  { key: "foto_cacat_tubuh", label: "Foto Cacat Tubuh", type: "image" },
  { key: "keterangan_lain", label: "Keterangan" },
] as const;

const mapRegistrasiKategoriToFilter = (kategori: string) => {
  const normalized = String(kategori || "").trim().toUpperCase();
  if (normalized === "DEWASA" || normalized === "BKD") return "BKD";
  if (normalized === "ANAK" || normalized === "BKA") return "BKA";
  return "ALL";
};

const RegistrasiKlienPage = () => {
  const [registrasiOnline, setRegistrasiOnline] = useState<RegistrasiItem[]>([]);
  const [filter, setFilter] = useState<RegistrasiKategoriFilter>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    alt: string;
  } | null>(null);
  const { toast } = useToast();

  const baseUrl = (apiClient.defaults.baseURL || "http://localhost:5000").replace(/\/$/, "");

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiClient.get<RegistrasiItem[]>("/api/registrasi-klien");
      setRegistrasiOnline(res.data);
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

  const handleTerima = async (item: RegistrasiItem) => {
    setActionLoading(true);
    try {
      await apiClient.post("/api/registrasi-klien/terima", { id: item.id });
      toast({
        title: "Berhasil",
        description: `Registrasi ${item.nama_lengkap} diterima.`,
      });
      await fetchData();
    } catch (error) {
      toast({
        title: "Gagal",
        description: "Gagal menerima registrasi.",
        variant: "destructive",
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleTolak = async (item: RegistrasiItem) => {
    setActionLoading(true);
    try {
      await apiClient.delete(`/api/registrasi-klien/tolak/${item.id}`);
      toast({
        title: "Berhasil",
        description: `Registrasi ${item.nama_lengkap} ditolak.`,
      });
      await fetchData();
    } catch (error) {
      toast({
        title: "Gagal",
        description: "Gagal menolak registrasi.",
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
  const filtered = registrasiOnline
    .filter((item) => {
      if (filter === "ALL") return true;
      return mapRegistrasiKategoriToFilter(item.kategori_klien) === filter;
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

  const formatImageUrl = (value: string) => `${baseUrl}/${value.replace(/\\/g, "/")}`;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold text-foreground">Kelola Registrasi Klien</h1>
          <p className="text-sm text-muted-foreground">
            Halaman ini menampilkan antrean registrasi online yang belum diproses.
            Data yang diterima akan langsung masuk ke menu Klien.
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
              Pencarian Registrasi
            </p>
            <p className="text-xs text-muted-foreground">
              Gunakan nama klien untuk mempersempit antrean yang tampil.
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
          antrean{searchQuery ? ` untuk "${searchQuery}"` : ""}.
        </p>
      </div>

      <div className="bg-card rounded-xl shadow-sm border border-border overflow-hidden">
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[7400px] text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left px-6 py-5 font-medium text-muted-foreground">
                  NO
                </th>
                {TABLE_COLUMNS.map((col: any) => (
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
                    Tidak ada antrean registrasi.
                  </td>
                </tr>
              ) : (
                paginatedData.map((item, index) => (
                  <tr key={item.id} className="border-b border-border hover:bg-muted/30">
                    <td className="px-6 py-6 font-medium text-foreground align-top">{startIndex + index + 1}</td>
                    {TABLE_COLUMNS.map((col: any) => (
                      <td key={col.key} className="px-6 py-6 text-muted-foreground align-top min-w-[150px]">
                        {col.type === "badge" ? (
                          <span
                            className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                              mapRegistrasiKategoriToFilter(item.kategori_klien) === "BKD"
                                ? "bg-navy/10 text-navy"
                                : "bg-gold/20 text-gold"
                            }`}
                          >
                            {mapRegistrasiKategoriToFilter(item.kategori_klien)}
                          </span>
                        ) : col.type === "image" ? (
                          item[col.key as keyof RegistrasiItem] ? (
                            <button
                              onClick={() => setLightboxImage({ src: formatImageUrl(item[col.key as keyof RegistrasiItem] as string), alt: `${col.label} ${item.nama_lengkap}` })}
                              className="block"
                            >
                              <figure className="h-20 w-20 overflow-hidden rounded-lg border border-border bg-background shadow-sm">
                                <img src={formatImageUrl(item[col.key as keyof RegistrasiItem] as string)} alt={`${col.label} ${item.nama_lengkap}`} className="h-full w-full object-cover transition duration-200 hover:scale-110" />
                              </figure>
                            </button>
                          ) : "-"
                        ) : col.type === "date" ? (
                          formatDateToDmy(item[col.key as keyof RegistrasiItem] as string)
                        ) : (
                          item[col.key as keyof RegistrasiItem] || "-"
                        )}
                      </td>
                    ))}
                    <td className="px-6 py-6 text-right align-top whitespace-nowrap">
                      <div className="flex justify-end gap-2">
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <button className="p-1.5 rounded hover:bg-green-50 text-green-600" disabled={actionLoading}>
                              <CheckCircle size={18} />
                            </button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Terima Registrasi?</AlertDialogTitle>
                              <AlertDialogDescription>Data akan dipindahkan ke menu Klien.</AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Batal</AlertDialogCancel>
                              <AlertDialogAction onClick={() => handleTerima(item)}>Ya, Terima</AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>

                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <button className="p-1.5 rounded hover:bg-destructive/10 text-destructive" disabled={actionLoading}>
                              <XCircle size={18} />
                            </button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Tolak Registrasi?</AlertDialogTitle>
                              <AlertDialogDescription>Data akan dihapus secara permanen.</AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Batal</AlertDialogCancel>
                              <AlertDialogAction onClick={() => handleTolak(item)}>Ya, Tolak</AlertDialogAction>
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

      <ImageLightbox
        image={lightboxImage}
        onClose={() => setLightboxImage(null)}
        ariaLabel="Preview foto registrasi klien"
      />
    </div>
  );
};

export default RegistrasiKlienPage;
