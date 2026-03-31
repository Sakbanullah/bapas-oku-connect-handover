import { useCallback, useEffect, useState } from "react";
import { Job, Pegawai } from "@/lib/types";
import {
  Plus,
  AlertTriangle,
  Clock,
  CheckCircle,
  Circle,
  Edit,
  Trash2,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import axios from "axios";
import { apiClient } from "@/lib/api";
import { formatDateToDmy } from "@/lib/date";

const statusIcon = {
  pending: <Circle size={14} className="text-gold" />,
  in_progress: <Clock size={14} className="text-navy-light" />,
  completed: <CheckCircle size={14} className="text-green-600" />,
};
const statusLabel = {
  pending: "Pending",
  in_progress: "In Progress",
  completed: "Completed",
};
const priorityColor = {
  low: "bg-muted text-muted-foreground",
  medium: "bg-gold/20 text-gold",
  high: "bg-destructive/10 text-destructive",
};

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

const getErrorMessage = (error: unknown) => {
  if (axios.isAxiosError(error)) {
    return error.response?.data?.error || error.message;
  }
  if (error instanceof Error) return error.message;
  return "Terjadi kesalahan";
};

const JobsPage = () => {
  const [data, setData] = useState<Job[]>([]);
  const [pegawaiPk, setPegawaiPk] = useState<Pegawai[]>([]);
  const [filter, setFilter] = useState<"all" | Job["status"]>("all");
  const [showForm, setShowForm] = useState(false);
  const [editingJobId, setEditingJobId] = useState<string | null>(null);
  const [form, setForm] = useState({
    title: "",
    description: "",
    assignedTo: "",
    priority: "medium" as Job["priority"],
    dueDate: "",
  });
  const { toast } = useToast();

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const API_URL = "/api/job-monitoring";
  const API_PEGAWAI_URL = "/api/pegawai";

  const fetchJobs = useCallback(async () => {
    try {
      const res = await apiClient.get<JobApiResponse[]>(API_URL);
      setData(
        res.data.map((item) => ({
          ...item,
          id: String(item.id),
          assignedTo: String(item.assignedTo),
          assignedBy: item.assignedBy ? String(item.assignedBy) : "",
        })),
      );
    } catch (error: unknown) {
      toast({
        title: "Error",
        description: getErrorMessage(error),
        variant: "destructive",
      });
    }
  }, [toast]);

  const fetchPegawaiPk = useCallback(async () => {
    try {
      const res = await apiClient.get<PegawaiApiResponse[]>(API_PEGAWAI_URL);
      setPegawaiPk(
        res.data.map((item) => ({
          ...item,
          id: String(item.id),
          kategori: String(item.kategori).toLowerCase() as Pegawai["kategori"],
        })),
      );
    } catch (error: unknown) {
      toast({
        title: "Error",
        description: getErrorMessage(error),
        variant: "destructive",
      });
    }
  }, [toast]);

  useEffect(() => {
    fetchJobs();
    fetchPegawaiPk();
  }, [fetchJobs, fetchPegawaiPk]);

  const filtered =
    filter === "all" ? data : data.filter((j) => j.status === filter);

  const resetForm = () => {
    setEditingJobId(null);
    setShowForm(false);
    setForm({
      title: "",
      description: "",
      assignedTo: "",
      priority: "medium",
      dueDate: "",
    });
  };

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

  // Reset pagination on filter change
  useEffect(() => {
    setCurrentPage(1);
  }, [filter]);

  const handleAddOrUpdate = async () => {
    if (!form.title || !form.assignedTo || !form.dueDate) {
      toast({
        title: "Error",
        description: "Field wajib diisi",
        variant: "destructive",
      });
      return;
    }
    try {
      const savedUserRaw = localStorage.getItem("bapas_user");
      const savedUser = savedUserRaw ? JSON.parse(savedUserRaw) : null;

      if (editingJobId) {
        await apiClient.put(`${API_URL}/${editingJobId}`, form);
      } else {
        await apiClient.post(API_URL, {
          ...form,
          assignedBy: savedUser?.id || null,
        });
      }

      toast({
        title: "Berhasil",
        description: editingJobId ? "Job diperbarui" : "Job ditambahkan",
      });
      resetForm();
      fetchJobs();
    } catch (error: unknown) {
      toast({
        title: "Error",
        description: getErrorMessage(error),
        variant: "destructive",
      });
    }
  };

  const updateStatus = async (id: string, status: Job["status"]) => {
    try {
      await apiClient.patch(`${API_URL}/${id}/status`, { status });
      toast({ title: "Status diperbarui" });
      fetchJobs();
    } catch (error: unknown) {
      toast({
        title: "Error",
        description: getErrorMessage(error),
        variant: "destructive",
      });
    }
  };

  const handleEdit = (job: Job) => {
    setEditingJobId(job.id);
    setForm({
      title: job.title,
      description: job.description || "",
      assignedTo: job.assignedTo,
      priority: job.priority,
      dueDate: job.dueDate,
    });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Hapus job ini?")) return;
    try {
      await apiClient.delete(`${API_URL}/${id}`);
      toast({ title: "Dihapus", description: "Job berhasil dihapus" });
      fetchJobs();
    } catch (error: unknown) {
      toast({
        title: "Error",
        description: getErrorMessage(error),
        variant: "destructive",
      });
    }
  };

  const isOverdue = (j: Job) =>
    j.status !== "completed" && new Date(j.dueDate) < new Date();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">Job Monitoring</h1>
        <button
          onClick={() => setShowForm(true)}
          className="bg-navy text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-navy-light"
        >
          <Plus size={16} /> Assign Job
        </button>
      </div>
      <div className="flex gap-2 flex-wrap">
        {(["all", "pending", "in_progress", "completed"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === f ? "bg-navy text-primary-foreground" : "bg-muted text-foreground"}`}
          >
            {f === "all" ? "Semua" : statusLabel[f]}
          </button>
        ))}
      </div>
      {showForm && (
        <div className="bg-card rounded-xl p-6 shadow-sm border border-border space-y-4">
          <h3 className="font-bold">
            {editingJobId ? "Edit Job" : "Assign Job Baru"}
          </h3>
          <input
            placeholder="Judul job"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
          />
          <textarea
            placeholder="Deskripsi"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm min-h-[80px]"
          />
          <select
            value={form.assignedTo}
            onChange={(e) => setForm({ ...form, assignedTo: e.target.value })}
            className="h-10 rounded-md border border-input bg-background px-3 text-sm w-full"
          >
            <option value="">Pilih Pegawai</option>
            {pegawaiPk.map((p) => (
              <option key={p.id} value={p.id}>
                {p.nama}
              </option>
            ))}
          </select>
          <div className="flex gap-4">
            <select
              value={form.priority}
              onChange={(e) =>
                setForm({
                  ...form,
                  priority: e.target.value as Job["priority"],
                })
              }
              className="h-10 rounded-md border border-input bg-background px-3 text-sm"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
            <input
              type="date"
              value={form.dueDate}
              onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
              className="h-10 rounded-md border border-input bg-background px-3 text-sm"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleAddOrUpdate}
              className="bg-navy text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:bg-navy-light"
            >
              Simpan
            </button>
            <button
              onClick={resetForm}
              className="bg-muted text-foreground px-4 py-2 rounded-lg text-sm font-medium"
            >
              Batal
            </button>
          </div>
        </div>
      )}
      <div className="space-y-3">
        {paginatedData.map((j) => {
          const pegawai = pegawaiPk.find((p) => p.id === j.assignedTo);
          return (
            <div
              key={j.id}
              className={`bg-card rounded-xl p-5 shadow-sm border ${isOverdue(j) ? "border-destructive/50" : "border-border"}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    {statusIcon[j.status]}
                    <h4 className="font-bold text-foreground text-sm">
                      {j.title}
                    </h4>
                    {isOverdue(j) && (
                      <span className="flex items-center gap-1 text-xs text-destructive">
                        <AlertTriangle size={12} /> Overdue
                      </span>
                    )}
                  </div>
                  <p className="text-muted-foreground text-xs mb-2">
                    {j.description}
                  </p>
                  <div className="flex gap-3 text-xs text-muted-foreground">
                <span>
                  Pegawai:{" "}
                  <strong className="text-foreground">
                    {pegawai?.nama || "-"}
                  </strong>
                </span>
                <span>
                  Deadline: {formatDateToDmy(j.dueDate) || "-"}
                </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-medium ${priorityColor[j.priority]}`}
                    >
                      {j.priority}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={j.status}
                    onChange={(e) =>
                      updateStatus(j.id, e.target.value as Job["status"])
                    }
                    className="h-8 rounded-md border border-input bg-background px-2 text-xs"
                  >
                    <option value="pending">Pending</option>
                    <option value="in_progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                  <button
                    onClick={() => handleEdit(j)}
                    className="p-1.5 rounded hover:bg-navy/10 text-navy"
                    title="Edit job"
                  >
                    <Edit size={14} />
                  </button>
                  <button
                    onClick={() => handleDelete(j.id)}
                    className="p-1.5 rounded hover:bg-destructive/10 text-destructive"
                    title="Hapus job"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pagination Controls */}
      <div className="p-4 bg-card rounded-xl border border-border flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-xs text-muted-foreground">
          Menampilkan{" "}
          <span className="font-medium">{isShowAll ? 1 : startIndex + 1}</span>{" "}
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
  );
};

export default JobsPage;
