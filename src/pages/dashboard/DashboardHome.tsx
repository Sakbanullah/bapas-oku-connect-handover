import { useEffect, useMemo, useState } from "react";
import { apiClient as axios } from "@/lib/api";
import { Pegawai } from "@/lib/types";
import {
  BookOpenText,
  Clock,
  FileCheck,
  Newspaper,
  UserCheck,
  Users,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { formatDateToDmy } from "@/lib/date";

type PegawaiApiResponse = {
  id: number | string;
  nama: string;
  jabatan: string;
  foto?: string;
  kategori: string;
};

type KlienApiResponse = {
  id: number | string;
  nama?: string;
  type?: string;
};

type RegistrasiApiResponse = {
  id: number | string;
  nama_lengkap: string;
  kategori_klien: string;
  created_at?: string;
};

type WajibLaporApiResponse = {
  id: number | string;
  nama_lengkap: string;
  nomor_sk: string;
  created_at: string;
};

type BukuTamuApiResponse = {
  id: number | string;
  nama_lengkap: string;
  keperluan: string;
  keperluan_lainnya?: string | null;
  created_at: string;
};

type BeritaApiResponse = {
  id: number | string;
  judul: string;
  tanggal?: string;
  created_at?: string;
};

const cardClass = "rounded-xl border border-border bg-card p-5 shadow-sm";

const DashboardHome = () => {
  const [pegawai, setPegawai] = useState<Pegawai[]>([]);
  const [klien, setKlien] = useState<KlienApiResponse[]>([]);
  const [registrasi, setRegistrasi] = useState<RegistrasiApiResponse[]>([]);
  const [wajibLapor, setWajibLapor] = useState<WajibLaporApiResponse[]>([]);
  const [bukuTamu, setBukuTamu] = useState<BukuTamuApiResponse[]>([]);
  const [berita, setBerita] = useState<BeritaApiResponse[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [
          pegawaiRes,
          klienRes,
          registrasiRes,
          wajibLaporRes,
          bukuTamuRes,
          beritaRes,
        ] = await Promise.all([
          axios.get<PegawaiApiResponse[]>("/api/pegawai"),
          axios.get<KlienApiResponse[]>("/api/klien"),
          axios.get<RegistrasiApiResponse[]>("/api/registrasi-klien"),
          axios.get<WajibLaporApiResponse[]>("/api/wajib-lapor"),
          axios.get<BukuTamuApiResponse[]>("/api/buku-tamu"),
          axios.get<BeritaApiResponse[]>("/api/berita"),
        ]);

        setPegawai(
          pegawaiRes.data.map((item) => ({
            ...item,
            id: String(item.id),
            kategori: String(item.kategori).toLowerCase() as Pegawai["kategori"],
          })),
        );

        setKlien(klienRes.data);
        setRegistrasi(registrasiRes.data);
        setWajibLapor(wajibLaporRes.data);
        setBukuTamu(bukuTamuRes.data);
        setBerita(beritaRes.data);
      } catch {
        toast({
          title: "Error",
          description: "Gagal memuat data dashboard",
          variant: "destructive",
        });
      }
    };

    void fetchData();
  }, [toast]);

  const todayDateKey = new Date().toISOString().slice(0, 10);
  const bukuTamuToday = bukuTamu.filter(
    (item) => String(item.created_at || "").slice(0, 10) === todayDateKey,
  ).length;

  const latestGuestBook = useMemo(() => bukuTamu.slice(0, 5), [bukuTamu]);
  const latestRegistrasi = useMemo(() => registrasi.slice(0, 5), [registrasi]);

  const stats = [
    { icon: Users, label: "Pegawai", value: pegawai.length, color: "text-sky-600" },
    { icon: UserCheck, label: "Klien", value: klien.length, color: "text-emerald-600" },
    { icon: FileCheck, label: "Registrasi Masuk", value: registrasi.length, color: "text-amber-600" },
    { icon: Clock, label: "Wajib Lapor", value: wajibLapor.length, color: "text-violet-600" },
    { icon: BookOpenText, label: "Buku Tamu Hari Ini", value: bukuTamuToday, color: "text-rose-600" },
    { icon: Newspaper, label: "Total Berita", value: berita.length, color: "text-indigo-600" },
  ];

  const countPegawaiByKategori = (kategori: string) =>
    pegawai.filter(
      (item) => String(item.kategori || "").trim().toLowerCase() === kategori,
    ).length;

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Ringkasan operasional Bapas OKU Induk dari layanan publik dan data utama.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className={cardClass}>
            <s.icon size={24} className={`${s.color} mb-2`} />
            <p className="text-2xl font-bold text-foreground">{s.value}</p>
            <p className="text-sm text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <div className={`${cardClass} space-y-4`}>
          <div>
            <h3 className="font-bold text-foreground">Sorotan Layanan</h3>
            <p className="text-xs text-muted-foreground">
              Status cepat untuk layanan publik yang perlu dipantau admin.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-xl border border-border bg-background/70 p-4">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Registrasi Online</p>
              <p className="mt-1 text-2xl font-bold text-foreground">{registrasi.length}</p>
              <p className="text-xs text-muted-foreground mt-1">Menunggu review admin.</p>
            </div>
            <div className="rounded-xl border border-border bg-background/70 p-4">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Wajib Lapor</p>
              <p className="mt-1 text-2xl font-bold text-foreground">{wajibLapor.length}</p>
              <p className="text-xs text-muted-foreground mt-1">Laporan masuk.</p>
            </div>
            <div className="rounded-xl border border-border bg-background/70 p-4">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Buku Tamu Hari Ini</p>
              <p className="mt-1 text-2xl font-bold text-foreground">{bukuTamuToday}</p>
              <p className="text-xs text-muted-foreground mt-1">Kunjungan tercatat.</p>
            </div>
          </div>
        </div>

        <div className={`${cardClass} space-y-4`}>
          <div>
            <h3 className="font-bold text-foreground">Komposisi Pegawai</h3>
            <p className="text-xs text-muted-foreground">
              Ringkasan kategori pegawai yang aktif di sistem.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-xl border border-border bg-background/70 p-4">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Pembimbing Kemasyarakatan</p>
              <p className="mt-1 text-2xl font-bold text-foreground">
                {countPegawaiByKategori("pembimbing kemasyarakatan")}
              </p>
            </div>
            <div className="rounded-xl border border-border bg-background/70 p-4">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Pejabat Struktural</p>
              <p className="mt-1 text-2xl font-bold text-foreground">
                {countPegawaiByKategori("pejabat struktural")}
              </p>
            </div>
            <div className="rounded-xl border border-border bg-background/70 p-4">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Fungsional Umum</p>
              <p className="mt-1 text-2xl font-bold text-foreground">
                {countPegawaiByKategori("fungsional umum")}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <div className={`${cardClass} space-y-4`}>
          <div>
            <h3 className="font-bold text-foreground">Registrasi Terbaru</h3>
            <p className="text-xs text-muted-foreground">
              Permintaan registrasi online yang baru masuk.
            </p>
          </div>
          <div className="space-y-3">
            {latestRegistrasi.length === 0 ? (
              <p className="text-sm text-muted-foreground">Belum ada registrasi masuk.</p>
            ) : (
              latestRegistrasi.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-border bg-background/70 p-4"
                >
                  <p className="font-semibold text-foreground">{item.nama_lengkap}</p>
                  <p className="text-xs text-muted-foreground">
                    {item.kategori_klien || "-"}
                    {item.created_at ? ` | ${formatDateToDmy(item.created_at)}` : ""}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>

        <div className={`${cardClass} space-y-4`}>
          <div>
            <h3 className="font-bold text-foreground">Buku Tamu Terbaru</h3>
            <p className="text-xs text-muted-foreground">
              Pengunjung terakhir yang tercatat dari layanan online.
            </p>
          </div>
          <div className="space-y-3">
            {latestGuestBook.length === 0 ? (
              <p className="text-sm text-muted-foreground">Belum ada data buku tamu.</p>
            ) : (
              latestGuestBook.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-border bg-background/70 p-4"
                >
                  <p className="font-semibold text-foreground">{item.nama_lengkap}</p>
                  <p className="text-xs text-muted-foreground">
                    {item.keperluan === "Lainnya"
                      ? item.keperluan_lainnya || "Lainnya"
                      : item.keperluan}
                    {item.created_at ? ` | ${formatDateToDmy(item.created_at)}` : ""}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
