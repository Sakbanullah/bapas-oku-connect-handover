import { useState, useEffect } from "react";
import { SuratMasuk } from "@/lib/types";
import { Plus, Edit, Trash2, MailOpen, Download } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiClient as axios } from "@/lib/api";
import { formatDateToDmy } from "@/lib/date";
import ConfirmActionDialog from "@/components/dashboard/ConfirmActionDialog";

const SuratMasukPage = () => {
  const [data, setData] = useState<
    (SuratMasuk & { fileName?: string; fileUrl?: string })[]
  >([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<
    (SuratMasuk & { fileName?: string; fileUrl?: string }) | null
  >(null);
  const [form, setForm] = useState({
    tanggal: "",
    nomorSurat: "",
    suratDari: "",
    perihal: "",
    file: null as File | null,
  });

  const { toast } = useToast();
  const API_URL = "/api/surat-masuk";

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // ==================== LOAD DATA ====================
  const fetchData = async () => {
    try {
      const res = await axios.get(API_URL);
      // Perbaikan field: nomor_surat, surat_dari, tanggal format YYYY-MM-DD
      const list = res.data.map((item: any) => ({
        ...item,
        nomorSurat: item.nomor_surat, // fix snake_case
        suratDari: item.surat_dari, // fix snake_case
        tanggal: item.tanggal?.slice(0, 10), // ambil YYYY-MM-DD
        fileName: item.file_name,
        fileUrl: item.file_path ? `${API_URL}/download/${item.id}` : null,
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

  const resetForm = () => {
    setShowForm(false);
    setEditing(null);
    setForm({
      tanggal: "",
      nomorSurat: "",
      suratDari: "",
      perihal: "",
      file: null,
    });
  };

  // ==================== SAVE / CREATE / UPDATE ====================
  const handleSave = async () => {
    if (!form.tanggal || !form.nomorSurat || !form.suratDari || !form.perihal) {
      toast({
        title: "Error",
        description: "Semua field wajib diisi",
        variant: "destructive",
      });
      return;
    }

    try {
      const dateStr = form.tanggal ? form.tanggal.split("T")[0] : "";
      const formData = new FormData();
      formData.append("tanggal", dateStr);
      formData.append("nomorSurat", form.nomorSurat);
      formData.append("suratDari", form.suratDari);
      formData.append("perihal", form.perihal);
      if (form.file) formData.append("file", form.file);

      if (editing) {
        // UPDATE
        await axios.put(`${API_URL}/${editing.id}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast({ title: "Berhasil", description: "Surat masuk diperbarui" });
      } else {
        // CREATE
        await axios.post(API_URL, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast({ title: "Berhasil", description: "Surat masuk ditambahkan" });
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

  // ==================== EDIT ====================
  const handleEdit = (
    s: SuratMasuk & { fileName?: string; fileUrl?: string },
  ) => {
    setEditing(s);
    setForm({
      tanggal: s.tanggal ? s.tanggal.split("T")[0] : "",
      nomorSurat: s.nomorSurat,
      suratDari: s.suratDari,
      perihal: s.perihal,
      file: null,
    });
    setShowForm(true);
  };

  // ==================== DELETE ====================
  const handleDelete = async (id: string | number) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      toast({ title: "Berhasil", description: "Surat masuk dihapus" });
      fetchData();
    } catch (err: any) {
      toast({
        title: "Error",
        description: err.message,
        variant: "destructive",
      });
    }
  };

  const downloadPDF = async (id: string | number, fileName: string) => {
    try {
      const response = await axios.get(`${API_URL}/download/${id}`, {
        responseType: "blob",
      });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", fileName || "surat.pdf");
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Gagal mendownload file: " + error.message,
        variant: "destructive",
      });
    }
  };

  // Pagination Logic
  const totalItems = data.length;
  const isShowAll = itemsPerPage === -1;
  const totalPages = isShowAll ? 1 : Math.ceil(totalItems / itemsPerPage);

  const startIndex = isShowAll ? 0 : (currentPage - 1) * itemsPerPage;
  const paginatedData = isShowAll
    ? data
    : data.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <MailOpen size={24} /> Surat Masuk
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

      {showForm && (
        <div className="bg-card rounded-xl p-6 shadow-sm border border-border space-y-4">
          <h3 className="font-bold">
            {editing ? "Edit Surat Masuk" : "Tambah Surat Masuk"}
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-muted-foreground">Tanggal</label>
              <input
                type="date"
                value={form.tanggal}
                onChange={(e) => setForm({ ...form, tanggal: e.target.value })}
                className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground">
                Nomor Surat
              </label>
              <input
                value={form.nomorSurat}
                onChange={(e) =>
                  setForm({ ...form, nomorSurat: e.target.value })
                }
                className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
                placeholder="Nomor surat masuk"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground">
                Surat Dari
              </label>
              <input
                value={form.suratDari}
                onChange={(e) =>
                  setForm({ ...form, suratDari: e.target.value })
                }
                className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
                placeholder="Pengirim surat"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground">
                Upload PDF (Opsional)
              </label>
              <input
                accept="application/pdf"
                type="file"
                onChange={(e) =>
                  setForm({ ...form, file: e.target.files?.[0] || null })
                }
                className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
              />
              {form.file && (
                <p className="text-xs mt-1 text-muted-foreground">
                  Pilih: {form.file.name}
                </p>
              )}
              {editing && !form.file && editing.fileName && (
                <p className="text-xs mt-1 text-muted-foreground">
                  File sekarang: {editing.fileName}
                </p>
              )}
            </div>
          </div>
          <input
            placeholder="Perihal"
            value={form.perihal}
            onChange={(e) => setForm({ ...form, perihal: e.target.value })}
            className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
          />
          <div className="flex gap-2">
            {editing ? (
              <ConfirmActionDialog
                title="Konfirmasi Simpan"
                description="Apakah Anda yakin ingin menyimpan perubahan surat masuk ini?"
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
                  No
                </th>
                <th className="text-left p-4 font-medium text-muted-foreground">
                  Nomor Surat
                </th>
              <th className="text-left p-4 font-medium text-muted-foreground">
                Tanggal
              </th>
              <th className="text-left p-4 font-medium text-muted-foreground">
                Dari
              </th>
              <th className="text-left p-4 font-medium text-muted-foreground">
                Perihal
              </th>
              <th className="text-left p-4 font-medium text-muted-foreground">
                PDF
              </th>
              <th className="text-right p-4 font-medium text-muted-foreground">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody>
              {paginatedData.map((s, index) => (
                <tr
                  key={s.id}
                  className="border-b border-border hover:bg-muted/30"
                >
                  <td className="p-4 font-medium text-foreground">
                    {startIndex + index + 1}
                  </td>
                  <td className="p-4 font-mono text-xs font-medium text-foreground">
                    {s.nomorSurat}
                  </td>
                <td className="p-4 text-muted-foreground">
                  {formatDateToDmy(s.tanggal) || "-"}
                </td>
                <td className="p-4 text-muted-foreground">{s.suratDari}</td>
                <td className="p-4 text-muted-foreground">{s.perihal}</td>
                <td className="p-4 text-muted-foreground">
                  {s.fileUrl ? (
                    <button
                      onClick={() =>
                        downloadPDF(s.id, s.fileName || "surat.pdf")
                      }
                      className="inline-flex items-center text-navy hover:opacity-70 transition-opacity"
                    >
                      <Download size={16} />
                    </button>
                  ) : (
                    <span className="text-xs text-muted-foreground">-</span>
                  )}
                </td>
                <td className="p-4 text-right">
                  <button
                    onClick={() => handleEdit(s)}
                    className="p-1.5 rounded hover:bg-navy/10 text-navy mr-1"
                  >
                    <Edit size={16} />
                  </button>
                  <ConfirmActionDialog
                    title="Konfirmasi Hapus"
                    description="Apakah Anda yakin ingin menghapus surat masuk ini?"
                    onConfirm={() => handleDelete(s.id)}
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

export default SuratMasukPage;
