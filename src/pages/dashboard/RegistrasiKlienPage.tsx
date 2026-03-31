import { useEffect, useMemo, useState } from "react";
import { apiClient } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { Edit, Trash2 } from "lucide-react";
import { formatDateToDmy } from "@/lib/date";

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

const ACTIONS_COLUMN_KEY = "actions" as const;

const TABLE_COLUMNS = [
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
  { key: ACTIONS_COLUMN_KEY, label: "Aksi" },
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

const DATETIME_COLUMNS = new Set(["created_at", "updated_at"]);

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
  const [data, setData] = useState<RegistrasiItem[]>([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    alt: string;
  } | null>(null);
  const handleEdit = (item: RegistrasiItem) => {
    toast({
      title: "Edit registrasi",
      description: `Ubah data ${item.nama_lengkap} segera atau hubungi admin.`,
    });
  };

  const handleDelete = (item: RegistrasiItem) => {
    toast({
      title: "Hapus registrasi",
      description: `Hapus ${item.nama_lengkap} hanya bisa dilakukan oleh admin.`,
      variant: "destructive",
    });
  };

  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxImage(null);
      }
    };

    if (lightboxImage) {
      window.addEventListener("keydown", handleEsc);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      window.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [lightboxImage]);

  const baseUrl =
    (apiClient.defaults.baseURL || "http://localhost:5000").replace(/\/$/, "");

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await apiClient.get<RegistrasiItem[]>("/api/registrasi-klien");
        setData(res.data);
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

    fetchData();
  }, [toast]);

  const rowCount = data.length;
  const summary = useMemo(
    () => ({
      total: rowCount,
    }),
    [rowCount],
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold text-foreground">Registrasi Klien Online</h1>
        <p className="text-sm text-muted-foreground max-w-3xl">
          Lihat seluruh permintaan registrasi dan data pendukung yang masuk melalui formulir publik.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
          <p className="text-sm text-muted-foreground">Total entri</p>
          <p className="text-2xl font-bold text-foreground">{summary.total}</p>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-lg font-semibold text-foreground">Daftar Registrasi</p>
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Tabel</p>
          </div>
          {loading && (
            <span className="text-xs font-semibold text-navy">Memuat...</span>
          )}
        </div>

        <div className="overflow-auto">
          <table className="w-full min-w-[5500px] text-left text-sm">
            <thead className="text-xs uppercase text-muted-foreground">
              <tr>
                <th className="py-2 px-5 font-semibold text-foreground">No</th>
                {TABLE_COLUMNS.map((column) => (
                  <th key={column.key} className="py-2 px-5 font-semibold text-foreground">
                    {column.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
                  {data.length === 0 && !loading ? (
                    <tr>
                      <td colSpan={TABLE_COLUMNS.length + 1} className="py-6 px-5 text-center text-sm text-muted-foreground">
                        Belum ada registrasi masuk.
                      </td>
                    </tr>
              ) : (
                data.map((row, rowIndex) => (
                  <tr
                    key={row.id}
                    className="border-t border-border even:bg-background"
                  >
                    <td className="py-2 px-5 text-sm text-muted-foreground">{rowIndex + 1}</td>
                    {TABLE_COLUMNS.map((column) => {
                      if (column.key === ACTIONS_COLUMN_KEY) {
                        return (
                          <td key={column.key} className="py-2 px-5 text-sm">
                            <div className="flex gap-2">
                              <button
                                type="button"
                                onClick={() => handleEdit(row)}
                                className={`${actionIconButtonClass} text-navy hover:bg-navy/10`}
                                aria-label={`Edit registrasi ${row.nama_lengkap}`}
                              >
                                <Edit size={16} />
                                <span className="sr-only">Edit registrasi</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDelete(row)}
                                className={`${actionIconButtonClass} text-destructive hover:bg-destructive/10`}
                                aria-label={`Hapus registrasi ${row.nama_lengkap}`}
                              >
                                <Trash2 size={16} />
                                <span className="sr-only">Hapus registrasi</span>
                              </button>
                            </div>
                          </td>
                        );
                      }

                      const columnKey = column.key as keyof RegistrasiItem;
                      const value = row[columnKey];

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
                                  src: formatImageUrl(value, baseUrl),
                                  alt: `${column.label} ${row.nama_lengkap}`,
                                })
                              }
                              className="block"
                            >
                              <figure className={imageSizeClass}>
                                <img
                                  src={formatImageUrl(value, baseUrl)}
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
                        value ?? null,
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
      {lightboxImage && (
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
    </div>
  );
};

export default RegistrasiKlienPage;
