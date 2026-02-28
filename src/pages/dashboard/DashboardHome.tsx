import { useEffect, useMemo, useState } from "react";
import { apiClient as axios } from "@/lib/api";
import { Job, Pegawai } from "@/lib/types";
import {
  Briefcase,
  Clock,
  CheckCircle,
  AlertTriangle,
  TrendingUp,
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
} from "recharts";
import { useToast } from "@/hooks/use-toast";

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

const DashboardHome = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [pegawai, setPegawai] = useState<Pegawai[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [jobsRes, pegawaiRes] = await Promise.all([
          axios.get<JobApiResponse[]>("/api/job-monitoring"),
          axios.get<PegawaiApiResponse[]>("/api/pegawai"),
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
            kategori: String(
              item.kategori,
            ).toLowerCase() as Pegawai["kategori"],
          })),
        );
      } catch {
        toast({
          title: "Error",
          description: "Gagal memuat data dashboard",
          variant: "destructive",
        });
      }
    };

    fetchData();
  }, [toast]);

  const total = jobs.length;
  const pending = jobs.filter((j) => j.status === "pending").length;
  const inProgress = jobs.filter((j) => j.status === "in_progress").length;
  const completed = jobs.filter((j) => j.status === "completed").length;
  const overdue = jobs.filter(
    (j) => j.status !== "completed" && new Date(j.dueDate) < new Date(),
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
          total: jobs.filter((j) => j.assignedTo === p.id).length,
        }))
        .filter((u) => u.total > 0),
    [jobs, pegawai],
  );

  const stats = [
    { icon: Briefcase, label: "Total Job", value: total, color: "text-navy" },
    { icon: Clock, label: "Pending", value: pending, color: "text-gold" },
    {
      icon: TrendingUp,
      label: "In Progress",
      value: inProgress,
      color: "text-navy-light",
    },
    {
      icon: CheckCircle,
      label: "Completed",
      value: completed,
      color: "text-green-600",
    },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={i}
            className="rounded-xl border border-border bg-card p-5 shadow-sm"
          >
            <s.icon size={24} className={s.color + " mb-2"} />
            <p className="text-2xl font-bold text-foreground">{s.value}</p>
            <p className="text-sm text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      {overdue > 0 && (
        <div className="flex items-center gap-3 rounded-xl border border-destructive/30 bg-destructive/10 p-4">
          <AlertTriangle className="text-destructive" />
          <p className="text-sm font-medium text-destructive">
            {overdue} job melewati deadline (overdue)
          </p>
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <h3 className="mb-4 font-bold text-foreground">Status Job</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                outerRadius={80}
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}`}
              >
                {pieData.map((d, i) => (
                  <Cell key={i} fill={d.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <h3 className="mb-4 font-bold text-foreground">Job per Pegawai</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={perUser}>
              <XAxis dataKey="nama" tick={{ fontSize: 11 }} />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar
                dataKey="selesai"
                fill="hsl(142, 71%, 45%)"
                name="Selesai"
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="total"
                fill="hsl(220, 70%, 50%)"
                name="Total"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
