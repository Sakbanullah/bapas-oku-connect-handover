import { useState, useEffect } from "react";
import { Klien } from "@/lib/types";
import { Plus, Edit, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiClient as axios } from "@/lib/api";

const KlienPage = () => {
  const [data, setData] = useState<Klien[]>([]);
  const [filter, setFilter] = useState<"ALL" | "BKD" | "BKA">("ALL");
  const [editing, setEditing] = useState<Klien | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    nama: "",
    type: "BKD" as Klien["type"],
    perkara: "",
    tanggalMasuk: "",
  });
  const { toast } = useToast();

  const API_URL = "/api/klien";

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // ✅ Tambahan: fetch data dari backend
  const fetchData = async () => {
    try {
      const res = await axios.get(API_URL); // ambil data dari backend
      // normalisasi field tanggal_masuk jadi tanggalMasuk
      const list = res.data.map((item: any) => ({
        ...item,
        tanggalMasuk: item.tanggal_masuk
          ? item.tanggal_masuk.split("T")[0]
          : "",
      }));
      setData(list);
    } catch (err: any) {
      toast({
        title: "Error",
        description: err.message,
        variant: "destructive",
      });
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filtered =
    filter === "ALL" ? data : data.filter((k) => k.type === filter);

  // ✅ Diubah: sekarang pakai API
  const handleSave = async () => {
    if (!form.nama || !form.perkara || !form.tanggalMasuk) {
      toast({
        title: "Error",
        description: "Semua field wajib diisi",
        variant: "destructive",
      });
      return;
    }

    try {
      if (editing) {
        await axios.put(`${API_URL}/${editing.id}`, form);
        toast({ title: "Berhasil", description: "Klien diperbarui" });
      } else {
        await axios.post(API_URL, form);
        toast({ title: "Berhasil", description: "Klien ditambahkan" });
      }

      resetForm();
      fetchData();
    } catch (err: any) {
      toast({
        title: "Error",
        description: err.message,
        variant: "destructive",
      });
    }
  };

  // ✅ Diubah: sekarang pakai API
  const handleDelete = async (id: string) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      toast({ title: "Dihapus", description: "Klien berhasil dihapus" });
      fetchData();
    } catch (err: any) {
      toast({
        title: "Error",
        description: err.message,
        variant: "destructive",
      });
    }
  };

  const handleEdit = (k: Klien) => {
    setEditing(k);
    setForm({
      nama: k.nama,
      type: k.type,
      perkara: k.perkara,
      tanggalMasuk: k.tanggalMasuk,
    });
    setShowForm(true);
  };

  const resetForm = () => {
    setForm({ nama: "", type: "BKD", perkara: "", tanggalMasuk: "" });
    setEditing(null);
    setShowForm(false);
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

  // Reset to page 1 on filter change
  useEffect(() => {
    setCurrentPage(1);
  }, [filter]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">Kelola Klien</h1>
        <button
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
          className="bg-navy text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-navy-light"
        >
          <Plus size={16} /> Tambah
        </button>
      </div>

      <div className="flex gap-2">
        {(["ALL", "BKD", "BKA"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === f
                ? "bg-navy text-primary-foreground"
                : "bg-muted text-foreground hover:bg-muted/80"
            }`}
          >
            {f === "ALL" ? "Semua" : f}
          </button>
        ))}
      </div>

      {showForm && (
        <div className="bg-card rounded-xl p-6 shadow-sm border border-border space-y-4">
          <h3 className="font-bold">
            {editing ? "Edit Klien" : "Tambah Klien"}
          </h3>

          <input
            placeholder="Nama"
            value={form.nama}
            onChange={(e) => setForm({ ...form, nama: e.target.value })}
            className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
          />

          <select
            value={form.type}
            onChange={(e) =>
              setForm({
                ...form,
                type: e.target.value as Klien["type"],
              })
            }
            className="h-10 rounded-md border border-input bg-background px-3 text-sm"
          >
            <option value="BKD">BKD (Dewasa)</option>
            <option value="BKA">BKA (Anak)</option>
          </select>

          <input
            placeholder="Perkara"
            value={form.perkara}
            onChange={(e) => setForm({ ...form, perkara: e.target.value })}
            className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
          />

          <input
            type="date"
            value={form.tanggalMasuk}
            onChange={(e) =>
              setForm({
                ...form,
                tanggalMasuk: e.target.value,
              })
            }
            className="h-10 rounded-md border border-input bg-background px-3 text-sm"
          />

          <div className="flex gap-2">
            <button
              onClick={handleSave}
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

      <div className="bg-card rounded-xl shadow-sm border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="text-left p-4 font-medium text-muted-foreground">
                Nama
              </th>
              <th className="text-left p-4 font-medium text-muted-foreground">
                Tipe
              </th>
              <th className="text-left p-4 font-medium text-muted-foreground">
                Perkara
              </th>
              <th className="text-left p-4 font-medium text-muted-foreground">
                Tgl Masuk
              </th>
              <th className="text-right p-4 font-medium text-muted-foreground">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((k) => (
              <tr
                key={k.id}
                className="border-b border-border hover:bg-muted/30"
              >
                <td className="p-4 font-medium text-foreground">{k.nama}</td>
                <td className="p-4">
                  <span
                    className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                      k.type === "BKD"
                        ? "bg-navy/10 text-navy"
                        : "bg-gold/20 text-gold"
                    }`}
                  >
                    {k.type}
                  </span>
                </td>
                <td className="p-4 text-muted-foreground">{k.perkara}</td>
                <td className="p-4 text-muted-foreground">{k.tanggalMasuk}</td>
                <td className="p-4 text-right">
                  <button
                    onClick={() => handleEdit(k)}
                    className="p-1.5 rounded hover:bg-navy/10 text-navy mr-1"
                  >
                    <Edit size={16} />
                  </button>
                  <button
                    onClick={() => handleDelete(k.id)}
                    className="p-1.5 rounded hover:bg-destructive/10 text-destructive"
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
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

export default KlienPage;
