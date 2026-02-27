import { ActivityLog } from "@/lib/types";
import { useEffect, useState } from "react";
import { Activity } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const moduleColors: Record<string, string> = {
  JOB: "bg-navy/10 text-navy",
  BERITA: "bg-gold/20 text-gold",
  PEGAWAI: "bg-green-100 text-green-700",
  KLIEN: "bg-purple-100 text-purple-700",
  SURAT: "bg-blue-100 text-blue-700",
  AUTH: "bg-muted text-muted-foreground",
};

const ActivityLogPage = () => {
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [filter, setFilter] = useState("ALL");
  const { toast } = useToast();
  const modules = ["ALL", "JOB", "BERITA", "PEGAWAI", "KLIEN", "SURAT", "AUTH"];
  const filtered = filter === "ALL" ? logs : logs.filter((l) => l.module === filter);
  const formatWib = (value: string) =>
    new Date(value).toLocaleString("id-ID", {
      timeZone: "Asia/Jakarta",
      hour12: false,
    }) + " WIB";

  const fetchLogs = async () => {
    try {
      const res = await fetch("/api/activity-logs");
      if (!res.ok) throw new Error("Gagal mengambil activity log");
      const result = await res.json();
      setLogs(Array.isArray(result) ? result : []);
    } catch (err: any) {
      toast({
        title: "Error",
        description: err.message || "Gagal mengambil activity log",
        variant: "destructive",
      });
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground flex items-center gap-2"><Activity size={24} /> Activity Log</h1>
      <div className="flex gap-2 flex-wrap">
        {modules.map(m => (
          <button key={m} onClick={() => setFilter(m)} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${filter === m ? "bg-navy text-primary-foreground" : "bg-muted text-foreground"}`}>{m}</button>
        ))}
      </div>
      <div className="bg-card rounded-xl shadow-sm border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-border bg-muted/50">
            <th className="text-left p-4 font-medium text-muted-foreground">Waktu</th>
            <th className="text-left p-4 font-medium text-muted-foreground">User</th>
            <th className="text-left p-4 font-medium text-muted-foreground">Module</th>
            <th className="text-left p-4 font-medium text-muted-foreground">Action</th>
            <th className="text-left p-4 font-medium text-muted-foreground">Deskripsi</th>
          </tr></thead>
          <tbody>
            {filtered.map((l) => (
              <tr key={l.id} className="border-b border-border hover:bg-muted/30">
                <td className="p-4 text-muted-foreground text-xs">{formatWib(l.createdAt)}</td>
                <td className="p-4 font-medium text-foreground">{l.user}</td>
                <td className="p-4"><span className={`px-2 py-1 rounded-full text-xs font-medium ${moduleColors[l.module] || ""}`}>{l.module}</span></td>
                <td className="p-4 text-muted-foreground">{l.action}</td>
                <td className="p-4 text-muted-foreground">{l.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ActivityLogPage;
