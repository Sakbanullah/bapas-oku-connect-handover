import { activityLogAPI } from "@/lib/api-service";
import { useState, useEffect } from "react";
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
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("ALL");
  const { toast } = useToast();
  const modules = ["ALL", "JOB", "BERITA", "PEGAWAI", "KLIEN", "SURAT", "AUTH"];

  useEffect(() => {
    fetchActivityLogs();
  }, []);

  const fetchActivityLogs = async () => {
    try {
      setLoading(true);
      const result = await activityLogAPI.getAll();
      setData(result);
    } catch (error) {
      toast({ title: "Error", description: "Gagal memuat activity log", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const filtered = filter === "ALL" ? data : data.filter(l => l.module === filter);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground flex items-center gap-2"><Activity size={24} /> Activity Log</h1>
      <div className="flex gap-2 flex-wrap">
        {modules.map(m => (
          <button key={m} onClick={() => setFilter(m)} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${filter === m ? "bg-navy text-primary-foreground" : "bg-muted text-foreground"}`}>{m}</button>
        ))}
      </div>
      {loading ? (
        <div className="bg-card rounded-xl shadow-sm border border-border p-8 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-navy mx-auto mb-3"></div>
            <p className="text-muted-foreground">Memuat data...</p>
          </div>
        </div>
      ) : (
        <div className="bg-card rounded-xl shadow-sm border border-border overflow-hidden">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-border bg-muted/50">
              <th className="text-left p-4 font-medium text-muted-foreground">Waktu</th>
              <th className="text-left p-4 font-medium text-muted-foreground">User</th>
              <th className="text-left p-4 font-medium text-muted-foreground">Module</th>
              <th className="text-left p-4 font-medium text-muted-foreground">Action</th>
              <th className="text-left p-4 font-medium text-muted-foreground">Deskripsi</th>
            </tr></thead>
            <tbody>{filtered.map(l => (
              <tr key={l.id} className="border-b border-border hover:bg-muted/30">
                <td className="p-4 text-muted-foreground text-xs">{new Date(l.createdAt).toLocaleString("id-ID")}</td>
                <td className="p-4 font-medium text-foreground">{l.user}</td>
                <td className="p-4"><span className={`px-2 py-1 rounded-full text-xs font-medium ${moduleColors[l.module] || ""}`}>{l.module}</span></td>
                <td className="p-4 text-muted-foreground">{l.action}</td>
                <td className="p-4 text-muted-foreground">{l.description}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ActivityLogPage;
