import { useState } from "react";
import { dummyJobs, dummyPegawai } from "@/lib/dummy-data";
import { Job } from "@/lib/types";
import { Plus, AlertTriangle, Clock, CheckCircle, Circle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const statusIcon = { pending: <Circle size={14} className="text-gold" />, in_progress: <Clock size={14} className="text-navy-light" />, completed: <CheckCircle size={14} className="text-green-600" /> };
const statusLabel = { pending: "Pending", in_progress: "In Progress", completed: "Completed" };
const priorityColor = { low: "bg-muted text-muted-foreground", medium: "bg-gold/20 text-gold", high: "bg-destructive/10 text-destructive" };

const JobsPage = () => {
  const [data, setData] = useState<Job[]>(dummyJobs);
  const [filter, setFilter] = useState<"all" | Job["status"]>("all");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", description: "", assignedTo: "", priority: "medium" as Job["priority"], dueDate: "" });
  const { toast } = useToast();

  const filtered = filter === "all" ? data : data.filter(j => j.status === filter);

  const handleAdd = () => {
    if (!form.title || !form.assignedTo || !form.dueDate) { toast({ title: "Error", description: "Field wajib diisi", variant: "destructive" }); return; }
    setData(d => [...d, { id: String(Date.now()), ...form, assignedBy: "1", status: "pending", createdAt: new Date().toISOString().slice(0, 10) }]);
    toast({ title: "Berhasil", description: "Job ditambahkan" });
    setShowForm(false);
    setForm({ title: "", description: "", assignedTo: "", priority: "medium", dueDate: "" });
  };

  const updateStatus = (id: string, status: Job["status"]) => {
    setData(d => d.map(j => j.id === id ? { ...j, status, completedAt: status === "completed" ? new Date().toISOString().slice(0, 10) : undefined } : j));
    toast({ title: "Status diperbarui" });
  };

  const isOverdue = (j: Job) => j.status !== "completed" && new Date(j.dueDate) < new Date();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">Job Monitoring</h1>
        <button onClick={() => setShowForm(true)} className="bg-navy text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-navy-light"><Plus size={16} /> Assign Job</button>
      </div>
      <div className="flex gap-2 flex-wrap">
        {(["all", "pending", "in_progress", "completed"] as const).map(f => (
          <button key={f} onClick={() => setFilter(f)} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === f ? "bg-navy text-primary-foreground" : "bg-muted text-foreground"}`}>{f === "all" ? "Semua" : statusLabel[f]}</button>
        ))}
      </div>
      {showForm && (
        <div className="bg-card rounded-xl p-6 shadow-sm border border-border space-y-4">
          <h3 className="font-bold">Assign Job Baru</h3>
          <input placeholder="Judul job" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm" />
          <textarea placeholder="Deskripsi" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm min-h-[80px]" />
          <select value={form.assignedTo} onChange={e => setForm({ ...form, assignedTo: e.target.value })} className="h-10 rounded-md border border-input bg-background px-3 text-sm w-full">
            <option value="">Pilih Pegawai</option>
            {dummyPegawai.map(p => <option key={p.id} value={p.id}>{p.nama}</option>)}
          </select>
          <div className="flex gap-4">
            <select value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value as Job["priority"] })} className="h-10 rounded-md border border-input bg-background px-3 text-sm">
              <option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option>
            </select>
            <input type="date" value={form.dueDate} onChange={e => setForm({ ...form, dueDate: e.target.value })} className="h-10 rounded-md border border-input bg-background px-3 text-sm" />
          </div>
          <div className="flex gap-2">
            <button onClick={handleAdd} className="bg-navy text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:bg-navy-light">Simpan</button>
            <button onClick={() => setShowForm(false)} className="bg-muted text-foreground px-4 py-2 rounded-lg text-sm font-medium">Batal</button>
          </div>
        </div>
      )}
      <div className="space-y-3">
        {filtered.map(j => {
          const pegawai = dummyPegawai.find(p => p.id === j.assignedTo);
          return (
            <div key={j.id} className={`bg-card rounded-xl p-5 shadow-sm border ${isOverdue(j) ? "border-destructive/50" : "border-border"}`}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    {statusIcon[j.status]}
                    <h4 className="font-bold text-foreground text-sm">{j.title}</h4>
                    {isOverdue(j) && <span className="flex items-center gap-1 text-xs text-destructive"><AlertTriangle size={12} /> Overdue</span>}
                  </div>
                  <p className="text-muted-foreground text-xs mb-2">{j.description}</p>
                  <div className="flex gap-3 text-xs text-muted-foreground">
                    <span>Pegawai: <strong className="text-foreground">{pegawai?.nama || "-"}</strong></span>
                    <span>Deadline: {j.dueDate}</span>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${priorityColor[j.priority]}`}>{j.priority}</span>
                  </div>
                </div>
                <select value={j.status} onChange={e => updateStatus(j.id, e.target.value as Job["status"])} className="h-8 rounded-md border border-input bg-background px-2 text-xs">
                  <option value="pending">Pending</option><option value="in_progress">In Progress</option><option value="completed">Completed</option>
                </select>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default JobsPage;
