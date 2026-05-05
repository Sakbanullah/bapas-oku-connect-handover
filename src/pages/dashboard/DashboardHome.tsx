import { useEffect, useMemo, useState } from "react";
import { apiClient as axios } from "@/lib/api";
import { Job, Pegawai } from "@/lib/types";
import {
  AlertTriangle,
  BookOpenText,
  Briefcase,
  CheckCircle,
  Clock,
  FileCheck,
  Newspaper,
  UserCheck,
  Users,
} from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";
import { useToast } from "@/hooks/use-toast";
import { formatDateToDmy } from "@/lib/date";

type JobApiResponse = {
  id: number | string;
  title: string;
  description: string;
  assignedTo: number | string;
  assignedBy?: number | string | null;
  status: Job["status"];
  priority: Job["priority"];
  dueDate: string;
  completedAt?: string;
  createdAt: string;
};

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
  const [jobs, setJobs] = useState<Job[]>([]);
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
          jobsRes,
          pegawaiRes,
          klienRes,
          registrasiRes,
          wajibLaporRes,
          bukuTamuRes,
          beritaRes,
        ] = await Promise.all([
          axios.get<JobApiResponse[]>("/api/job-monitoring"),
          axios.get<PegawaiApiResponse[]>("/api/pegawai"),
          axios.get<KlienApiResponse[]>("/api/klien"),
          axios.get<RegistrasiApiResponse[]>("/api/registrasi-klien"),
          axios.get<WajibLaporApiResponse[]>("/api/wajib-lapor"),
          axios.get<BukuTamuApiResponse[]>("/api/buku-tamu"),
          axios.get<BeritaApiResponse[]>("/api/berita"),
        ]);

        setJobs(
          jobsRes.data.map((item) => ({
            ...item,
            id: String(item.id),
            assignedTo: String(item.assignedTo),
            assignedBy: item.assignedBy ? String(item.assignedBy) : "",
          })),
        );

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

  const totalJob = jobs.length;
  const pending = jobs.filter((j) => j.status === "pending").length;
  const inProgress = jobs.filter((j) => j.status === "in_progress").length;
  const completed = jobs.filter((j) => j.status === "completed").length;
  const overdue = jobs.filter(
    (j) => j.status !== "completed" && new Date(j.dueDate) < new Date(),
  ).length;

  const todayDateKey = new Date().toISOString().slice(0, 10);
  const bukuTamuToday = bukuTamu.filter(
    (item) => String(item.created_at || "").slice(0, 10) === todayDateKey,
  ).length;

  const pieData = [
    { name: "Pending", value: pending, color: "hsl(45, 93%, 47%)" },
    { name: "In Progress", value: inProgress, color: "hsl(220, 70%, 50%)" },
    { name: "Completed", value: completed, color: "hsl(142, 71%, 45%)" },
  ];

  const perUser = useMemo(
    () =>
      pegawai
        .map((p) => ({
          nama: p.nama.split(",")[0].split(".").pop()?.trim() || p.nama,
          selesai: jobs.filter(
            (j) => j.assignedTo === p.id && j.status === "completed",
          ).length,
          proses: jobs.filter(
            (j) => j.assignedTo === p.id && j.status === "in_progress",
          ).length,
          pending: jobs.filter(
            (j) => j.assignedTo === p.id && j.status === "pending",
          ).length,
          total: jobs.filter((j) => j.assignedTo === p.id).length,
        }))
        .filter((u) => u.total > 0)
        .sort((a, b) => b.total - a.total)
        .slice(0, 8),
    [jobs, pegawai],
  );

  const latestJobs = useMemo(
    () =>
      [...jobs]
        .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)))
        .slice(0, 5),
    [jobs],
  );

  const latestGuestBook = useMemo(() => bukuTamu.slice(0, 5), [bukuTamu]);
  const latestRegistrasi = useMemo(() => registrasi.slice(0, 5), [registrasi]);

  const stats = [
    { icon: Briefcase, label: "Total Job", value: totalJob, color: "text-navy" },
    { icon: Users, label: "Pegawai", value: pegawai.length, color: "text-sky-600" },
    { icon: UserCheck, label: "Klien", value: klien.length, color: "text-emerald-600" },
    { icon: FileCheck, label: "Registrasi Masuk", value: registrasi.length, color: "text-amber-600" },
    { icon: Clock, label: "Wajib Lapor", value: wajibLapor.length, color: "text-violet-600" },
    { icon: BookOpenText, label: "Buku Tamu Hari Ini", value: bukuTamuToday, color: "text-rose-600" },
    { icon: Newspaper, label: "Total Berita", value: berita.length, color: "text-indigo-600" },
    { icon: CheckCircle, label: "Job Selesai", value: completed, color: "text-green-600" },
  ];

  const countPegawaiByKategori = (kategori: string) =>
    pegawai.filter(
      (item) => String(item.kategori || "").trim().toLowerCase() === kategori,
    ).length;

  const getPegawaiName = (pegawaiId: string) =>
    pegawai.find((item) => item.id === pegawaiId)?.nama || "-";

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Ringkasan operasional Bapas OKU Induk dari pekerjaan, layanan publik, dan data utama.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className={cardClass}>
            <s.icon size={24} className={`${s.color} mb-2`} />
            <p className="text-2xl font-bold text-foreground">{s.value}</p>
            <p className="text-sm text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      {overdue > 0 && (
        <div className="flex items-center gap-3 rounded-xl border border-destructive/30 bg-destructive/10 p-4">
          <AlertTriangle className="text-destructive" />
          <p className="text-sm font-medium text-destructive">
            {overdue} job melewati deadline dan perlu tindak lanjut.
          </p>
        </div>
      )}

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className={`${cardClass} space-y-4`}>
          <div>
            <h3 className="font-bold text-foreground">Status Job</h3>
            <p className="text-xs text-muted-foreground">
              Gambaran distribusi pekerjaan yang sedang berjalan.
            </p>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                outerRadius={88}
                innerRadius={48}
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}`}
                stroke="hsl(var(--card))"
                strokeWidth={2}
              >
                {pieData.map((d) => (
                  <Cell key={d.name} fill={d.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className={`${cardClass} space-y-4`}>
          <div>
            <h3 className="font-bold text-foreground">Sorotan Layanan</h3>
            <p className="text-xs text-muted-foreground">
              Status cepat untuk layanan publik yang perlu dipantau admin.
            </p>
          </div>
          <div className="space-y-3">
            <div className="rounded-xl border border-border bg-background/70 p-4">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Registrasi Online</p>
              <p className="mt-1 text-2xl font-bold text-foreground">{registrasi.length}</p>
              <p className="text-sm text-muted-foreground">Menunggu review admin.</p>
            </div>
            <div className="rounded-xl border border-border bg-background/70 p-4">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Wajib Lapor</p>
              <p className="mt-1 text-2xl font-bold text-foreground">{wajibLapor.length}</p>
              <p className="text-sm text-muted-foreground">Laporan masuk yang belum diproses.</p>
            </div>
            <div className="rounded-xl border border-border bg-background/70 p-4">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Buku Tamu Hari Ini</p>
              <p className="mt-1 text-2xl font-bold text-foreground">{bukuTamuToday}</p>
              <p className="text-sm text-muted-foreground">Kunjungan tercatat pada hari ini.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <div className={`${cardClass} space-y-4`}>
          <div>
            <h3 className="font-bold text-foreground">Job per Pegawai</h3>
            <p className="text-xs text-muted-foreground">
              Kartu chart ini sekarang selalu terlihat, tanpa bergantung pada hover.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-background/60 p-3">
            <ResponsiveContainer width="100%" height={320}>
              <BarChart
                data={perUser}
                margin={{ top: 12, right: 16, left: 0, bottom: 8 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="hsl(var(--border))"
                />
                <XAxis
                  dataKey="nama"
                  tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
                />
                <Tooltip
                  cursor={{ fill: "hsl(var(--muted) / 0.35)" }}
                  contentStyle={{
                    borderRadius: "12px",
                    border: "1px solid hsl(var(--border))",
                    background: "hsl(var(--card))",
                  }}
                />
                <Legend />
                <Bar
                  dataKey="pending"
                  fill="hsl(45, 93%, 47%)"
                  name="Pending"
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="proses"
                  fill="hsl(220, 70%, 50%)"
                  name="In Progress"
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="selesai"
                  fill="hsl(142, 71%, 45%)"
                  name="Selesai"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className={`${cardClass} space-y-4`}>
          <div>
            <h3 className="font-bold text-foreground">Komposisi Pegawai</h3>
            <p className="text-xs text-muted-foreground">
              Ringkasan kategori pegawai yang aktif di sistem.
            </p>
          </div>
          <div className="space-y-3">
            <div className="rounded-xl border border-border bg-background/70 p-4">
              <p className="text-sm text-muted-foreground">Pembimbing Kemasyarakatan</p>
              <p className="mt-1 text-xl font-bold text-foreground">
                {countPegawaiByKategori("pembimbing kemasyarakatan")}
              </p>
            </div>
            <div className="rounded-xl border border-border bg-background/70 p-4">
              <p className="text-sm text-muted-foreground">Pejabat Struktural</p>
              <p className="mt-1 text-xl font-bold text-foreground">
                {countPegawaiByKategori("pejabat struktural")}
              </p>
            </div>
            <div className="rounded-xl border border-border bg-background/70 p-4">
              <p className="text-sm text-muted-foreground">Fungsional Umum</p>
              <p className="mt-1 text-xl font-bold text-foreground">
                {countPegawaiByKategori("fungsional umum")}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className={`${cardClass} space-y-4`}>
          <div>
            <h3 className="font-bold text-foreground">Job Terbaru</h3>
            <p className="text-xs text-muted-foreground">
              Update job terbaru yang masuk ke sistem.
            </p>
          </div>
          <div className="space-y-3">
            {latestJobs.length === 0 ? (
              <p className="text-sm text-muted-foreground">Belum ada job.</p>
            ) : (
              latestJobs.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-border bg-background/70 p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold text-foreground">{item.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {getPegawaiName(item.assignedTo)} | deadline {formatDateToDmy(item.dueDate)}
                      </p>
                    </div>
                    <span className="rounded-full bg-muted px-2 py-1 text-[10px] font-semibold uppercase text-foreground">
                      {item.status.replace("_", " ")}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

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
