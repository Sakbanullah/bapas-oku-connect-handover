import { useEffect, useMemo, useRef, useState } from "react";
import { apiClient } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle, XCircle } from "lucide-react";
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
  kategori_klien: string;
  jenis_kelamin: string;
  agama: string;
  kelurahan: string;
  kecamatan: string;
  kabupaten: string;
  nomor_hp_klien: string;
  nama_ayah: string;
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

type RegistrasiDiterimaItem = RegistrasiItem & {
  archive_id: number;
  registrasi_online_id: number;
  klien_id: number | null;
  accepted_by: string | null;
  accepted_at: string;
  source_created_at: string | null;
  source_updated_at: string | null;
};

type RegistrasiTab = "online" | "diterima";

const ACTIONS_COLUMN_KEY = "actions" as const;

const BASE_TABLE_COLUMNS = [
  { key: "email", label: "Email" },
  { key: "tanggal_diterima", label: "Tanggal Diterima" },
  { key: "nama_lengkap", label: "Nama Lengkap" },
  { key: "residivis", label: "Residivis" },
  { key: "tempat_lahir", label: "Tempat Lahir" },
  { key: "tanggal_lahir", label: "Tanggal Lahir" },
  { key: "pendidikan", label: "Pendidikan" },
  { key: "pekerjaan_semula", label: "Pekerjaan Semula" },
  { key: "kategori_klien", label: "Kategori Klien" },
  { key: "jenis_kelamin", label: "Jenis Kelamin" },
  { key: "agama", label: "Agama" },
  { key: "kelurahan", label: "Kelurahan" },
  { key: "kecamatan", label: "Kecamatan" },
  { key: "kabupaten", label: "Kabupaten" },
  { key: "nomor_hp_klien", label: "Nomor HP Klien" },
  { key: "nama_ayah", label: "Nama Ayah" },
  { key: "nomor_hp_penjamin", label: "Nomor HP Penjamin" },
  { key: "nomor_register", label: "Nomor Register" },
  { key: "nomor_sk", label: "Nomor SK" },
  { key: "tanggal_sk", label: "Tanggal SK" },
  { key: "upt_asal", label: "UPT Asal" },
  { key: "masa_pembimbingan", label: "Masa Pembimbingan" },
  { key: "tanggal_pembimbingan_awal", label: "Tanggal Awal" },
  { key: "tanggal_pembimbingan_lanjutan", label: "Tanggal Lanjutan" },
  { key: "tanggal_pembimbingan_akhir", label: "Tanggal Akhir" },
  { key: "perkara", label: "Perkara" },
  { key: "masa_pidana", label: "Masa Pidana" },
  { key: "tanggal_ditahan", label: "Tanggal Ditahan" },
  { key: "dua_per_tiga_mp", label: "2/3 MP" },
  { key: "ekspirasi", label: "Ekspirasi" },
  { key: "jenis_laporan", label: "Jenis Laporan" },
  { key: "nama_pk", label: "Nama PK" },
  { key: "foto_tampak_depan", label: "Foto Depan" },
  { key: "foto_tampak_kanan", label: "Foto Kanan" },
  { key: "foto_tampak_kiri", label: "Foto Kiri" },
  { key: "foto_ciri_khusus", label: "Foto Ciri Khusus" },
  { key: "foto_cacat_tubuh", label: "Foto Cacat Tubuh" },
  { key: "keterangan_lain", label: "Keterangan Lain" },
];

const ONLINE_TABLE_COLUMNS = [
  ...BASE_TABLE_COLUMNS,
  { key: ACTIONS_COLUMN_KEY, label: "Aksi" },
];

const ACCEPTED_TABLE_COLUMNS = [
  { key: "accepted_at", label: "Diterima Pada" },
  { key: "accepted_by", label: "Diterima Oleh" },
  ...BASE_TABLE_COLUMNS,
];

const FILE_COLUMNS = new Set([
  "foto_tampak_depan",
  "foto_tampak_kanan",
  "foto_tampak_kiri",
  "foto_ciri_khusus",
  "foto_cacat_tubuh",
]);

const DATE_COLUMNS = new Set([
  "tanggal_diterima",
  "tanggal_lahir",
  "tanggal_sk",
  "tanggal_pembimbingan_awal",
  "tanggal_pembimbingan_lanjutan",
  "tanggal_pembimbingan_akhir",
  "tanggal_ditahan",
  "ekspirasi",
]);

const DATETIME_COLUMNS = new Set([
  "created_at",
  "updated_at",
  "accepted_at",
  "source_created_at",
  "source_updated_at",
]);

const formatDateTimeValue = (value: string) => {
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return value;
  }
  return parsed.toLocaleString("id-ID");
};

const formatCellValue = (columnKey: string, value: string | null | undefined) => {
  if (!value) {
    return "-";
  }

  if (DATE_COLUMNS.has(columnKey)) {
    return formatDateToDmy(value) ?? value;
  }

  if (DATETIME_COLUMNS.has(columnKey)) {
    return formatDateTimeValue(value);
  }

  return value;
};

const formatImageUrl = (value: string, baseUrl: string) =>
  `${baseUrl}/${value.replace(/\\/g, "/")}`;

const imageSizeClass = "h-20 w-20 rounded-lg border border-border overflow-hidden bg-background shadow-sm";

const actionIconButtonClass =
  "flex items-center justify-center p-1.5 rounded transition";

const RegistrasiKlienPage = () => {
  const [registrasiOnline, setRegistrasiOnline] = useState<RegistrasiItem[]>([]);
  const [registrasiDiterima, setRegistrasiDiterima] = useState<RegistrasiDiterimaItem[]>([]);
  const [activeTab, setActiveTab] = useState<RegistrasiTab>("online");
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const { toast } = useToast();
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    alt: string;
  } | null>(null);
  const tableScrollRef = useRef<HTMLDivElement | null>(null);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [onlineRes, acceptedRes] = await Promise.all([
        apiClient.get<RegistrasiItem[]>("/api/registrasi-klien"),
        apiClient.get<RegistrasiDiterimaItem[]>("/api/registrasi-klien/diterima"),
      ]);

      setRegistrasiOnline(onlineRes.data);
      setRegistrasiDiterima(acceptedRes.data);
    } catch (error) {
      toast({
        title: "Gagal memuat data registrasi",
        description: "Silakan coba lagi nanti.",
        variant: "destructive",
      });
      console.error("Registrasi klien fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleTerima = async (item: RegistrasiItem) => {
    setActionLoading(true);
    try {
      await apiClient.post("/api/registrasi-klien/terima", { id: item.id });
      toast({
        title: "Berhasil",
        description: `Registrasi ${item.nama_lengkap} diterima dan dipindahkan ke klien.`,
      });
      await fetchData(); // Refresh data
    } catch (error) {
      toast({
        title: "Gagal menerima registrasi",
        description: "Silakan coba lagi.",
        variant: "destructive",
      });
      console.error("Terima registrasi error:", error);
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
        description: `Registrasi ${item.nama_lengkap} ditolak dan dihapus.`,
      });
      await fetchData(); // Refresh data
    } catch (error) {
      toast({
        title: "Gagal menolak registrasi",
        description: "Silakan coba lagi.",
        variant: "destructive",
      });
      console.error("Tolak registrasi error:", error);
    } finally {
      setActionLoading(false);
    }
  };

  const baseUrl =
    (apiClient.defaults.baseURL || "http://localhost:5000").replace(/\/$/, "");

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    tableScrollRef.current?.scrollTo({
      left: 0,
      top: 0,
      behavior: "auto",
    });
  }, [activeTab, registrasiOnline.length, registrasiDiterima.length]);

  useEffect(() => {
    const previousHtmlOverflowX = document.documentElement.style.overflowX;

    document.documentElement.style.overflowX = "hidden";

    return () => {
      document.documentElement.style.overflowX = previousHtmlOverflowX;
    };
  }, []);

  const currentData =
    activeTab === "online" ? registrasiOnline : registrasiDiterima;
  const currentColumns =
    activeTab === "online" ? ONLINE_TABLE_COLUMNS : ACCEPTED_TABLE_COLUMNS;
  const rowCount = currentData.length;
  const summary = useMemo(
    () => ({
      total: rowCount,
      online: registrasiOnline.length,
      diterima: registrasiDiterima.length,
    }),
    [registrasiDiterima.length, registrasiOnline.length, rowCount],
  );

  return (
    <div className="min-w-0 max-w-full space-y-6 overflow-x-hidden">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold text-foreground">Registrasi Klien Online</h1>
        <p className="text-sm text-muted-foreground max-w-3xl">
          Lihat seluruh permintaan registrasi dan data pendukung yang masuk melalui formulir publik.
        </p>
      </div>

      <div className="grid min-w-0 gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
          <p className="text-sm text-muted-foreground">Total ditampilkan</p>
          <p className="text-2xl font-bold text-foreground">{summary.total}</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
          <p className="text-sm text-muted-foreground">Registrasi online</p>
          <p className="text-2xl font-bold text-foreground">{summary.online}</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
          <p className="text-sm text-muted-foreground">Registrasi diterima</p>
          <p className="text-2xl font-bold text-foreground">{summary.diterima}</p>
        </div>
      </div>

      <div className="min-w-0 max-w-full overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-sm space-y-4">
        <div className="flex gap-2">
          {([
            { key: "online", label: "Registrasi Online" },
            { key: "diterima", label: "Registrasi Diterima" },
          ] as const).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === tab.key
                  ? "bg-navy text-primary-foreground"
                  : "bg-muted text-foreground hover:bg-muted/80"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-lg font-semibold text-foreground">
              {activeTab === "online"
                ? "Daftar Registrasi Online"
                : "Daftar Registrasi Diterima"}
            </p>
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Tabel</p>
          </div>
          {(loading || actionLoading) && (
            <span className="text-xs font-semibold text-navy">Memuat...</span>
          )}
        </div>

        <div
          ref={tableScrollRef}
          className="w-full min-w-0 max-w-full overflow-x-auto overflow-y-hidden"
        >
          <table className="w-full min-w-[6000px] text-left text-sm">
            <thead className="text-xs uppercase text-muted-foreground">
              <tr>
                <th className="py-2 px-5 font-semibold text-foreground">No</th>
                {currentColumns.map((column) => (
                  <th key={column.key} className="py-2 px-5 font-semibold text-foreground">
                    {column.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
                  {currentData.length === 0 && !loading ? (
                    <tr>
                      <td colSpan={currentColumns.length + 1} className="py-6 px-5 text-center text-sm text-muted-foreground">
                        {activeTab === "online"
                          ? "Belum ada registrasi online masuk."
                          : "Belum ada riwayat registrasi diterima."}
                      </td>
                    </tr>
              ) : (
                currentData.map((row, rowIndex) => (
                  <tr
                    key={
                      activeTab === "online"
                        ? row.id
                        : (row as RegistrasiDiterimaItem).archive_id
                    }
                    className="border-t border-border even:bg-background"
                  >
                    <td className="py-2 px-5 text-sm text-muted-foreground">{rowIndex + 1}</td>
                    {currentColumns.map((column) => {
                      if (column.key === ACTIONS_COLUMN_KEY) {
                        const onlineRow = row as RegistrasiItem;

                        return (
                          <td key={column.key} className="py-2 px-5 text-sm">
                            <div className="flex gap-2">
                              <AlertDialog>
                                <AlertDialogTrigger asChild>
                                  <button
                                    type="button"
                                    className={`${actionIconButtonClass} text-green-600 hover:bg-green-50`}
                                    aria-label={`Terima registrasi ${onlineRow.nama_lengkap}`}
                                    disabled={actionLoading}
                                  >
                                    <CheckCircle size={16} />
                                    <span className="sr-only">Terima registrasi</span>
                                  </button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                  <AlertDialogHeader>
                                    <AlertDialogTitle>Konfirmasi Terima</AlertDialogTitle>
                                    <AlertDialogDescription>
                                      Apakah Anda yakin ingin menerima data ini? Data akan dipindahkan ke tabel klien utama.
                                    </AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogFooter>
                                    <AlertDialogCancel>Batal</AlertDialogCancel>
                                    <AlertDialogAction onClick={() => handleTerima(onlineRow)}>
                                      Ya
                                    </AlertDialogAction>
                                  </AlertDialogFooter>
                                </AlertDialogContent>
                              </AlertDialog>
                              <AlertDialog>
                                <AlertDialogTrigger asChild>
                                  <button
                                    type="button"
                                    className={`${actionIconButtonClass} text-red-600 hover:bg-red-50`}
                                    aria-label={`Tolak registrasi ${onlineRow.nama_lengkap}`}
                                    disabled={actionLoading}
                                  >
                                    <XCircle size={16} />
                                    <span className="sr-only">Tolak registrasi</span>
                                  </button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                  <AlertDialogHeader>
                                    <AlertDialogTitle>Konfirmasi Tolak</AlertDialogTitle>
                                    <AlertDialogDescription>
                                      Apakah Anda yakin ingin menolak data ini? Data akan dihapus secara permanen.
                                    </AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogFooter>
                                    <AlertDialogCancel>Batal</AlertDialogCancel>
                                    <AlertDialogAction onClick={() => handleTolak(onlineRow)}>
                                      Ya
                                    </AlertDialogAction>
                                  </AlertDialogFooter>
                                </AlertDialogContent>
                              </AlertDialog>
                            </div>
                          </td>
                        );
                      }

                      const value = (row as Record<string, unknown>)[column.key];

                      if (FILE_COLUMNS.has(column.key)) {
                        if (!value) {
                          return (
                            <td key={column.key} className="py-2 px-5 text-sm">
                              -
                            </td>
                          );
                        }

                        return (
                          <td key={column.key} className="py-2 px-5">
                            <button
                              type="button"
                              onClick={() =>
                                setLightboxImage({
                                  src: formatImageUrl(String(value), baseUrl),
                                  alt: `${column.label} ${row.nama_lengkap}`,
                                })
                              }
                              className="block"
                            >
                              <figure className={imageSizeClass}>
                                <img
                                  src={formatImageUrl(String(value), baseUrl)}
                                  alt={`${column.label} ${row.nama_lengkap}`}
                                  className="h-full w-full object-cover transition duration-200 hover:scale-110"
                                />
                              </figure>
                            </button>
                          </td>
                        );
                      }

                      const cellValue = formatCellValue(
                        column.key,
                        value !== null && value !== undefined ? String(value) : null,
                      );

                      return (
                        <td key={column.key} className="py-2 px-5 text-sm">
                          {cellValue}
                        </td>
                      );
                    })}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      {false && lightboxImage && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Preview foto registrasi"
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-[90vw]"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              className="absolute right-0 top-0 z-10 rounded-full bg-black/50 p-2 text-white transition hover:bg-black"
              aria-label="Tutup preview foto"
            >
              ✕
            </button>
            <img
              src={lightboxImage.src}
              alt={lightboxImage.alt}
              className="max-h-[calc(90vh-2rem)] max-w-[calc(90vw-2rem)] rounded-2xl object-contain shadow-2xl"
            />
          </div>
        </div>
      )}
      <ImageLightbox
        image={lightboxImage}
        onClose={() => setLightboxImage(null)}
        ariaLabel="Preview foto registrasi"
      />
    </div>
  );
};

export default RegistrasiKlienPage;
