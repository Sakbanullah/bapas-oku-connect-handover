import { ActivityLog } from "@/lib/types";
import { useEffect, useState } from "react";
import { Activity } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiClient as axios } from "@/lib/api";

const moduleColors: Record<string, string> = {
  JOB: "bg-navy/10 text-navy",
  BERITA: "bg-gold/20 text-gold",
  PEGAWAI: "bg-green-100 text-green-700",
  KLIEN: "bg-purple-100 text-purple-700",
  REGISTRASI: "bg-orange-100 text-orange-700",
  SURAT: "bg-blue-100 text-blue-700",
  EXPORT: "bg-sky-100 text-sky-700",
  AUTH: "bg-muted text-muted-foreground",
  SURVEI: "bg-amber-100 text-amber-700",
};

const ActivityLogPage = () => {
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [filter, setFilter] = useState("ALL");
  const { toast } = useToast();
  const modules = [
    "ALL",
    "JOB",
    "BERITA",
    "PEGAWAI",
    "KLIEN",
    "REGISTRASI",
    "SURAT",
    "SURVEI",
    "EXPORT",
    "AUTH",
  ];
  const filtered =
    filter === "ALL" ? logs : logs.filter((l) => l.module === filter);
  const formatWib = (value: string) =>
    new Date(value).toLocaleString("id-ID", {
      timeZone: "Asia/Jakarta",
      hour12: false,
    }) + " WIB";

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const fetchLogs = async () => {
    try {
      const res = await axios.get("/api/activity-logs");
      setLogs(Array.isArray(res.data) ? res.data : []);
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

  // Pagination Logic
  const totalItems = filtered.length;
  const isShowAll = itemsPerPage === -1;
  const totalPages = isShowAll ? 1 : Math.ceil(totalItems / itemsPerPage);

  const startIndex = isShowAll ? 0 : (currentPage - 1) * itemsPerPage;
  const paginatedData = isShowAll
    ? filtered
    : filtered.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  // Reset to page 1 on filter change
  useEffect(() => {
    setCurrentPage(1);
  }, [filter]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
        <Activity size={24} /> Activity Log
      </h1>
      <div className="flex gap-2 flex-wrap">
        {modules.map((m) => (
          <button
            key={m}
            onClick={() => setFilter(m)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${filter === m ? "bg-navy text-primary-foreground" : "bg-muted text-foreground"}`}
          >
            {m}
          </button>
        ))}
      </div>
      <div className="bg-card rounded-xl shadow-sm border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="text-left p-4 font-medium text-muted-foreground">
                Waktu
              </th>
              <th className="text-left p-4 font-medium text-muted-foreground">
                User
              </th>
              <th className="text-left p-4 font-medium text-muted-foreground">
                Module
              </th>
              <th className="text-left p-4 font-medium text-muted-foreground">
                Action
              </th>
              <th className="text-left p-4 font-medium text-muted-foreground">
                Deskripsi
              </th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((l) => (
              <tr
                key={l.id}
                className="border-b border-border hover:bg-muted/30"
              >
                <td className="p-4 text-muted-foreground text-xs">
                  {formatWib(l.createdAt)}
                </td>
                <td className="p-4 font-medium text-foreground">{l.user}</td>
                <td className="p-4">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${moduleColors[l.module] || ""}`}
                  >
                    {l.module}
                  </span>
                </td>
                <td className="p-4 text-muted-foreground">{l.action}</td>
                <td className="p-4 text-muted-foreground">{l.description}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination Controls */}
        <div className="p-4 border-t border-border bg-muted/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-muted-foreground">
            Menampilkan{" "}
            <span className="font-medium">
              {isShowAll ? 1 : startIndex + 1}
            </span>{" "}
            sampai{" "}
            <span className="font-medium">
              {isShowAll
                ? totalItems
                : Math.min(startIndex + itemsPerPage, totalItems)}
            </span>{" "}
            dari <span className="font-medium">{totalItems}</span> data
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <label className="text-xs text-muted-foreground font-medium whitespace-nowrap">
                Tampilkan:
              </label>
              <select
                value={itemsPerPage}
                onChange={(e) => {
                  setItemsPerPage(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="h-8 rounded-md border border-input bg-background px-2 text-[11px] font-medium"
              >
                <option value={10}>10 Baris</option>
                <option value={25}>25 Baris</option>
                <option value={50}>50 Baris</option>
                <option value={-1}>Semua</option>
              </select>
            </div>

            {!isShowAll && totalPages > 1 && (
              <div className="flex items-center gap-1">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="px-2 py-1 text-xs font-medium rounded border border-border bg-background hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Prev
                </button>
                <div className="px-3 text-xs font-bold text-navy">
                  {currentPage} / {totalPages}
                </div>
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="px-2 py-1 text-xs font-medium rounded border border-border bg-background hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivityLogPage;
