import { useState, useEffect, useMemo } from "react";
import { BukuSurat } from "@/lib/types";
import { Plus, Edit, Trash2, BookOpen } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

import { apiClient as axios } from "@/lib/api";
import ConfirmActionDialog from "@/components/dashboard/ConfirmActionDialog";

const API_URL = "/api/bukusurat";

const BukuSuratPage = () => {
  const [data, setData] = useState<BukuSurat[]>([]);
  const [bukuFilter, setBukuFilter] = useState<string>("ALL");
  const [editing, setEditing] = useState<BukuSurat | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ nama: "", kode: "" });
  const { toast } = useToast();

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // ambil data dari backend
  const fetchData = async () => {
    try {
      const res = await axios.get(API_URL);
      setData(res.data);
    } catch (err: any) {
      toast({
        title: "Error",
        description: "Gagal mengambil data",
        variant: "destructive",
      });
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSave = async () => {
    if (!form.nama || !form.kode) {
      toast({
        title: "Error",
        description: "Semua field wajib diisi",
        variant: "destructive",
      });
      return;
    }

    try {
      if (editing) {
        // update
        const res = await axios.put(`${API_URL}/${editing.id}`, form);
        setData((d) => d.map((b) => (b.id === editing.id ? res.data : b)));
        toast({ title: "Berhasil", description: "Buku diperbarui" });
      } else {
        // create
        const res = await axios.post(API_URL, form);
        setData((d) => [res.data, ...d]);
        toast({ title: "Berhasil", description: "Buku ditambahkan" });
      }
      resetForm();
    } catch (err: any) {
      toast({
        title: "Error",
        description: "Gagal menyimpan data",
        variant: "destructive",
      });
    }
  };

  const handleDelete = async (id: string | number) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setData((d) => d.filter((b) => String(b.id) !== String(id)));
      toast({ title: "Dihapus", description: "Buku surat dihapus" });
    } catch (err: any) {
      toast({
        title: "Error",
        description: "Gagal menghapus data",
        variant: "destructive",
      });
    }
  };

  const handleEdit = (b: BukuSurat) => {
    setEditing(b);
    setForm({ nama: b.nama, kode: b.kode });
    setShowForm(true);
  };

  const resetForm = () => {
    setForm({ nama: "", kode: "" });
    setEditing(null);
    setShowForm(false);
  };

  // filter data
  const displayedData = useMemo(
    () =>
      data.filter((b) =>
        bukuFilter === "ALL" ? true : String(b.id) === String(bukuFilter),
      ),
    [bukuFilter, data],
  );

  // Pagination Logic
  const totalItems = displayedData.length;
  const isShowAll = itemsPerPage === -1;
  const totalPages = isShowAll ? 1 : Math.ceil(totalItems / itemsPerPage);

  const startIndex = isShowAll ? 0 : (currentPage - 1) * itemsPerPage;
  const paginatedData = isShowAll
    ? displayedData
    : displayedData.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  // Reset to page 1 on filter change
  useEffect(() => {
    setCurrentPage(1);
  }, [bukuFilter]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <BookOpen size={24} /> Master Buku Surat
        </h1>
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

      <div className="w-56">
        <label className="text-xs text-muted-foreground">Filter Buku</label>
        <select
          value={bukuFilter}
          onChange={(e) => setBukuFilter(e.target.value)}
          className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
        >
          <option value="ALL">Semua Buku</option>
          {data.map((b) => (
            <option key={b.id} value={b.id}>
              {b.kode} - {b.nama}
            </option>
          ))}
        </select>
      </div>

      {showForm && (
        <div className="bg-card rounded-xl p-6 shadow-sm border border-border space-y-4">
          <h3 className="font-bold">
            {editing ? "Edit" : "Tambah"} Buku Surat
          </h3>
          <input
            placeholder="Kode (cth: PK)"
            value={form.kode}
            onChange={(e) =>
              setForm({ ...form, kode: e.target.value.toUpperCase() })
            }
            className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
          />
          <input
            placeholder="Nama buku"
            value={form.nama}
            onChange={(e) => setForm({ ...form, nama: e.target.value })}
            className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
          />
          <div className="flex gap-2">
            {editing ? (
              <ConfirmActionDialog
                title="Konfirmasi Simpan"
                description="Apakah Anda yakin ingin menyimpan perubahan buku surat ini?"
                onConfirm={handleSave}
                trigger={
                  <button
                    type="button"
                    className="bg-navy text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:bg-navy-light"
                  >
                    Simpan
                  </button>
                }
              />
            ) : (
              <button
                onClick={handleSave}
                className="bg-navy text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:bg-navy-light"
              >
                Simpan
              </button>
            )}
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
                Kode
              </th>
              <th className="text-left p-4 font-medium text-muted-foreground">
                Nama
              </th>
              <th className="text-right p-4 font-medium text-muted-foreground">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((b) => (
              <tr
                key={b.id}
                className="border-b border-border hover:bg-muted/30"
              >
                <td className="p-4 font-mono font-bold text-foreground">
                  {b.kode}
                </td>
                <td className="p-4 text-muted-foreground">{b.nama}</td>
                <td className="p-4 text-right">
                  <button
                    onClick={() => handleEdit(b)}
                    className="p-1.5 rounded hover:bg-navy/10 text-navy mr-1"
                  >
                    <Edit size={16} />
                  </button>
                  <ConfirmActionDialog
                    title="Konfirmasi Hapus"
                    description="Apakah Anda yakin ingin menghapus buku surat ini?"
                    onConfirm={() => handleDelete(b.id)}
                    trigger={
                      <button
                        type="button"
                        className="p-1.5 rounded hover:bg-destructive/10 text-destructive"
                      >
                        <Trash2 size={16} />
                      </button>
                    }
                  />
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

export default BukuSuratPage;
