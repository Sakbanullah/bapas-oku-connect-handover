import { useEffect, useMemo, useState } from "react";
import { apiClient } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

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
  foto_tampak_depan: string;
  foto_tampak_kanan: string;
  foto_tampak_kiri: string;
  foto_ciri_khusus: string;
  foto_cacat_tubuh: string;
  keterangan_lain: string;
  created_at: string;
  updated_at: string;
};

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
  { key: "created_at", label: "Dibuat" },
  { key: "updated_at", label: "Diperbarui" },
];

const FILE_COLUMNS = new Set([
  "foto_tampak_depan",
  "foto_tampak_kanan",
  "foto_tampak_kiri",
  "foto_ciri_khusus",
  "foto_cacat_tubuh",
]);

const RegistrasiKlienPage = () => {
  const [data, setData] = useState<RegistrasiItem[]>([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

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
          <table className="w-full min-w-[1200px] text-left text-sm">
            <thead className="text-xs uppercase text-muted-foreground">
              <tr>
                <th className="py-2 px-3 font-semibold text-foreground">#</th>
                {TABLE_COLUMNS.map((column) => (
                  <th key={column.key} className="py-2 px-3 font-semibold text-foreground">
                    {column.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.length === 0 && !loading ? (
                <tr>
                  <td colSpan={TABLE_COLUMNS.length + 1} className="py-6 px-3 text-center text-sm text-muted-foreground">
                    Belum ada registrasi masuk.
                  </td>
                </tr>
              ) : (
                data.map((row, rowIndex) => (
                  <tr
                    key={row.id}
                    className="border-t border-border even:bg-background"
                  >
                    <td className="py-2 px-3 text-sm text-muted-foreground">{rowIndex + 1}</td>
                    {TABLE_COLUMNS.map((column) => {
                      const value = row[column.key as keyof RegistrasiItem];
                      if (FILE_COLUMNS.has(column.key)) {
                        return (
                          <td key={column.key} className="py-2 px-3">
                            {value ? (
                              <a
                                href={`${baseUrl}/${value.replace(/\\/g, "/")}`}
                                target="_blank"
                                rel="noreferrer"
                                className="text-sm text-navy hover:underline underline-offset-2"
                              >
                                Lihat file
                              </a>
                            ) : (
                              "-"
                            )}
                          </td>
                        );
                      }
                      return (
                        <td key={column.key} className="py-2 px-3 text-sm">
                          {value || "-"}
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
    </div>
  );
};

export default RegistrasiKlienPage;
