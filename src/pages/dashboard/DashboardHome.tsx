import { dummyJobs, dummyPegawai } from "@/lib/dummy-data";
import { Briefcase, Clock, CheckCircle, AlertTriangle, TrendingUp } from "lucide-react";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const DashboardHome = () => {
  const total = dummyJobs.length;
  const pending = dummyJobs.filter(j => j.status === "pending").length;
  const inProgress = dummyJobs.filter(j => j.status === "in_progress").length;
  const completed = dummyJobs.filter(j => j.status === "completed").length;
  const overdue = dummyJobs.filter(j => j.status !== "completed" && new Date(j.dueDate) < new Date()).length;

  const pieData = [
    { name: "Pending", value: pending, color: "hsl(45, 93%, 47%)" },
    { name: "In Progress", value: inProgress, color: "hsl(220, 70%, 50%)" },
    { name: "Completed", value: completed, color: "hsl(142, 71%, 45%)" },
  ];

  const perUser = dummyPegawai.map(p => ({
    nama: p.nama.split(",")[0].split(".").pop()?.trim() || p.nama,
    selesai: dummyJobs.filter(j => j.assignedTo === p.id && j.status === "completed").length,
    total: dummyJobs.filter(j => j.assignedTo === p.id).length,
  })).filter(u => u.total > 0);

  const ranking = [...perUser].sort((a, b) => b.selesai - a.selesai);

  const stats = [
    { icon: Briefcase, label: "Total Job", value: total, color: "text-navy" },
    { icon: Clock, label: "Pending", value: pending, color: "text-gold" },
    { icon: TrendingUp, label: "In Progress", value: inProgress, color: "text-navy-light" },
    { icon: CheckCircle, label: "Completed", value: completed, color: "text-green-600" },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <div key={i} className="bg-card rounded-xl p-5 shadow-sm border border-border">
            <s.icon size={24} className={s.color + " mb-2"} />
            <p className="text-2xl font-bold text-foreground">{s.value}</p>
            <p className="text-sm text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      {overdue > 0 && (
        <div className="bg-destructive/10 border border-destructive/30 rounded-xl p-4 flex items-center gap-3">
          <AlertTriangle className="text-destructive" />
          <p className="text-sm text-destructive font-medium">{overdue} job melewati deadline (overdue)</p>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-card rounded-xl p-6 shadow-sm border border-border">
          <h3 className="font-bold text-foreground mb-4">Status Job</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                {pieData.map((d, i) => <Cell key={i} fill={d.color} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card rounded-xl p-6 shadow-sm border border-border">
          <h3 className="font-bold text-foreground mb-4">Job per Pegawai</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={perUser}>
              <XAxis dataKey="nama" tick={{ fontSize: 11 }} />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="selesai" fill="hsl(142, 71%, 45%)" name="Selesai" radius={[4, 4, 0, 0]} />
              <Bar dataKey="total" fill="hsl(220, 70%, 50%)" name="Total" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-card rounded-xl p-6 shadow-sm border border-border">
        <h3 className="font-bold text-foreground mb-4">🏆 Ranking Pegawai</h3>
        <div className="space-y-3">
          {ranking.map((r, i) => (
            <div key={i} className="flex items-center gap-4">
              <span className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center text-sm font-bold text-gold">{i + 1}</span>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">{r.nama}</p>
                <div className="w-full bg-muted rounded-full h-2 mt-1">
                  <div className="bg-navy h-2 rounded-full" style={{ width: `${r.total > 0 ? (r.selesai / r.total) * 100 : 0}%` }} />
                </div>
              </div>
              <span className="text-sm text-muted-foreground">{r.selesai}/{r.total}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
