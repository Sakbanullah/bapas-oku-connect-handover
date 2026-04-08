import { useState, useEffect } from "react";
import { Berita } from "@/lib/types";
import { Plus, Edit, Trash2, Calendar, Image } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiClient as axios } from "@/lib/api";
import { formatDateToDmy } from "@/lib/date";
import ConfirmActionDialog from "@/components/dashboard/ConfirmActionDialog";
import ImageLightbox from "@/components/dashboard/ImageLightbox";

const BeritaPage = () => {
  const [data, setData] = useState<(Berita & { gambarUrl?: string })[]>([]);
  const [editing, setEditing] = useState<
    (Berita & { gambarUrl?: string }) | null
  >(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    judul: "",
    isi: "",
    tanggal: "",
    gambar: null as File | null,
  });
  const { toast } = useToast();
  const [previewImage, setPreviewImage] = useState<{
    src: string;
    alt: string;
  } | null>(null);

  // api endpoint for berita
  const API_URL = "/api/berita";

  // pagination state (same pattern used in other pages)
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const toDateOnly = (value: string) => {
    if (!value) return "";
    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) return value.slice(0, 10);
    return parsed.toISOString().split("T")[0];
  };

  // ================= Fetch Data dari API =================
  const fetchData = async () => {
    try {
      const res = await axios.get(API_URL);
      const result = res.data;
      const mapped = result.map((b: any) => ({
        ...b,
        tanggal: toDateOnly(b.tanggal),
        gambarUrl: b.gambar ? "/" + b.gambar.replace(/\\/g, "/") : "",
      }));
      setData(mapped);
    } catch (err) {
      console.error(err);
      toast({
        title: "Error",
        description: "Gagal mengambil berita",
        variant: "destructive",
      });
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ================= Reset Form =================
  const resetForm = () => {
    setForm({ judul: "", isi: "", tanggal: "", gambar: null });
    setEditing(null);
    setShowForm(false);
  };

  // ================= Simpan / Update =================
  const handleSave = async () => {
    if (!form.judul || !form.isi || !form.tanggal) {
      toast({
        title: "Error",
        description: "Semua field wajib diisi",
        variant: "destructive",
      });
      return;
    }

    try {
      const formData = new FormData();
      formData.append("judul", form.judul);
      formData.append("isi", form.isi);
      formData.append("tanggal", form.tanggal);
      if (form.gambar) formData.append("gambar", form.gambar);

      if (editing) {
        // Update
        await axios.put(`${API_URL}/${editing.id}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast({ title: "Berhasil", description: "Berita diperbarui" });
      } else {
        // Create
        await axios.post(API_URL, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast({ title: "Berhasil", description: "Berita ditambahkan" });
      }

      resetForm();
      fetchData();
    } catch (err: any) {
      console.error(err);
      toast({
        title: "Error",
        description: err.message,
        variant: "destructive",
      });
    }
  };

  // ================= Hapus =================
  const handleDelete = async (id: string | number) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      toast({ title: "Berhasil", description: "Berita berhasil dihapus" });
      fetchData();
    } catch (err: any) {
      console.error(err);
      toast({
        title: "Error",
        description: err.message,
        variant: "destructive",
      });
    }
  };

  // ================= Edit =================
  const handleEdit = (b: Berita & { gambarUrl?: string }) => {
    setEditing(b);
    setForm({
      judul: b.judul,
      isi: b.isi,
      tanggal: toDateOnly(b.tanggal),
      gambar: null,
    });
    setShowForm(true);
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

  // ================= UI =================
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">Kelola Berita</h1>
        <button
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
          className="bg-navy text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-navy-light transition-colors"
        >
          <Plus size={16} /> Tambah Berita
        </button>
      </div>

      {showForm && (
        <div className="bg-card rounded-xl p-6 shadow-sm border border-border space-y-4">
          <h3 className="font-bold text-foreground">
            {editing ? "Edit Berita" : "Tambah Berita"}
          </h3>
          <input
            type="text"
            placeholder="Judul berita"
            value={form.judul}
            onChange={(e) => setForm({ ...form, judul: e.target.value })}
            className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
          />
          <textarea
            placeholder="Isi berita"
            value={form.isi}
            onChange={(e) => setForm({ ...form, isi: e.target.value })}
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm min-h-[120px]"
          />
          <input
            type="date"
            value={form.tanggal}
            onChange={(e) => setForm({ ...form, tanggal: e.target.value })}
            className="h-10 rounded-md border border-input bg-background px-3 text-sm"
          />
          <div>
            <label className="text-xs text-muted-foreground">
              Upload Gambar
            </label>
            <input
              accept="image/*"
              type="file"
              onChange={(e) =>
                setForm({ ...form, gambar: e.target.files?.[0] || null })
              }
              className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
            />
            {form.gambar && (
              <p className="text-xs mt-1 text-muted-foreground">
                Pilih: {form.gambar.name}
              </p>
            )}
            {editing && !form.gambar && editing.gambarUrl && (
              <p className="text-xs mt-1 text-muted-foreground">
                Gambar sekarang ada
              </p>
            )}
          </div>
          <div className="flex gap-2">
            {editing ? (
              <ConfirmActionDialog
                title="Konfirmasi Simpan"
                description="Apakah Anda yakin ingin menyimpan perubahan berita ini?"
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
              className="bg-muted text-foreground px-4 py-2 rounded-lg text-sm font-medium hover:bg-muted/80"
            >
              Batal
            </button>
          </div>
        </div>
      )}

      <div className="bg-card rounded-xl shadow-sm border border-border overflow-x-auto">
          <table className="w-full text-sm whitespace-nowrap">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left p-4 font-medium text-muted-foreground">
                  No
                </th>
                <th className="text-left p-4 font-medium text-muted-foreground">
                  Tanggal
                </th>
                <th className="text-left p-4 font-medium text-muted-foreground">
                  Judul
                </th>
              <th className="text-left p-4 font-medium text-muted-foreground">
                Isi
              </th>
              <th className="text-left p-4 font-medium text-muted-foreground">
                <Image size={16} />
              </th>
              <th className="text-left p-4 font-medium text-muted-foreground">
                Views
              </th>
              <th className="text-left p-4 font-medium text-muted-foreground">
                Like
              </th>
              <th className="text-left p-4 font-medium text-muted-foreground">
                Share
              </th>
              <th className="text-right p-4 font-medium text-muted-foreground">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((b, index) => (
              <tr
                key={b.id}
                className="border-b border-border hover:bg-muted/30"
              >
                <td className="p-4 font-medium text-foreground">{startIndex + index + 1}</td>
                <td className="p-4 text-muted-foreground flex items-center gap-1">
                  <Calendar size={14} /> {formatDateToDmy(b.tanggal) || "-"}
                </td>
                <td className="p-4 font-medium text-foreground">{b.judul}</td>
                <td className="p-4 text-muted-foreground max-w-md truncate">
                  {b.isi}
                </td>
                <td className="p-4">
                  {b.gambarUrl ? (
                    <button
                      type="button"
                      onClick={() =>
                        setPreviewImage({ src: b.gambarUrl!, alt: b.judul })
                      }
                      className="inline-block"
                    >
                      <img
                        src={b.gambarUrl}
                        alt={b.judul}
                        className="w-12 h-12 rounded object-cover transition hover:scale-110"
                      />
                    </button>
                  ) : (
                    <div className="w-12 h-12 rounded bg-muted flex items-center justify-center">
                      <Image size={16} className="text-muted-foreground" />
                    </div>
                  )}
                </td>
                <td className="p-4 text-muted-foreground">
                  {b.viewCount || 0}
                </td>
                <td className="p-4 text-muted-foreground">
                  {b.likeCount || 0}
                </td>
                <td className="p-4 text-muted-foreground">
                  {b.shareCount || 0}
                </td>
                <td className="p-4 text-right">
                  <button
                    onClick={() => handleEdit(b)}
                    className="p-1.5 rounded hover:bg-navy/10 text-navy mr-1"
                  >
                    <Edit size={16} />
                  </button>
                  <ConfirmActionDialog
                    title="Konfirmasi Hapus"
                    description="Apakah Anda yakin ingin menghapus berita ini?"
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
      {false && previewImage && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Preview gambar berita"
          onClick={() => setPreviewImage(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-[90vw]"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPreviewImage(null)}
              className="absolute right-0 top-0 z-10 rounded-full bg-black/50 p-2 text-white transition hover:bg-black"
              aria-label="Tutup preview gambar"
            >
              ✕
            </button>
            <img
              src={previewImage.src}
              alt={previewImage.alt}
              className="max-h-[calc(90vh-2rem)] max-w-[calc(90vw-2rem)] rounded-2xl object-contain shadow-2xl"
            />
          </div>
        </div>
      )}
      <ImageLightbox
        image={previewImage}
        onClose={() => setPreviewImage(null)}
        ariaLabel="Preview gambar berita"
      />
    </div>
  );
};

export default BeritaPage;
