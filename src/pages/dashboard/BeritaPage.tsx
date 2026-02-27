import { useState, useEffect } from "react";
import { Berita } from "@/lib/types";
import { Plus, Edit, Trash2, Calendar, Image } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const BeritaPage = () => {
  const [data, setData] = useState<(Berita & { gambarUrl?: string })[]>([]);
  const [editing, setEditing] = useState<
    (Berita & { gambarUrl?: string }) | null
  >(null);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    judul: "",
    isi: "",
    tanggal: "",
    gambar: null as File | null,
  });

  const { toast } = useToast();

<<<<<<< HEAD
  // ================= FETCH DATA =================
=======
  const toDateOnly = (value: string) => {
    if (!value) return "";
    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) return value.slice(0, 10);
    return parsed.toISOString().split("T")[0];
  };

  // ================= Fetch Data dari API =================
>>>>>>> 1ae9beba21cb8ee0d7e2729039616097cc979bd7
  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/berita");
      if (!res.ok) throw new Error("Gagal mengambil berita");

      const result = await res.json();

      const mapped = result.map((b: any) => ({
        ...b,
        tanggal: toDateOnly(b.tanggal),
        gambarUrl: b.gambar ? "/" + b.gambar.replace(/\\/g, "/") : "",
      }));

      setData(mapped);
    } catch (err: any) {
      toast({
        title: "Error",
        description: err.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ================= RESET FORM =================
  const resetForm = () => {
    setForm({ judul: "", isi: "", tanggal: "", gambar: null });
    setEditing(null);
    setShowForm(false);
  };

  // ================= SAVE / UPDATE =================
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
      setLoading(true);

      const formData = new FormData();
      formData.append("judul", form.judul);
      formData.append("isi", form.isi);
      formData.append("tanggal", form.tanggal);
      if (form.gambar) formData.append("gambar", form.gambar);

      let res;

      if (editing) {
        res = await fetch(`/api/berita/${editing.id}`, {
          method: "PUT",
          body: formData,
        });
      } else {
        res = await fetch("/api/berita", {
          method: "POST",
          body: formData,
        });
      }

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || "Terjadi kesalahan pada server");
      }

      toast({
        title: "Berhasil",
        description: editing
          ? "Berita berhasil diperbarui"
          : "Berita berhasil ditambahkan",
      });

      resetForm();
      fetchData();
    } catch (err: any) {
      toast({
        title: "Error",
        description: err.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  // ================= DELETE =================
  const handleDelete = async (id: string) => {
    if (!confirm("Yakin ingin menghapus berita ini?")) return;

    try {
      setLoading(true);
      const res = await fetch(`/api/berita/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Gagal menghapus berita");

      toast({
        title: "Berhasil",
        description: "Berita berhasil dihapus",
      });

      fetchData();
    } catch (err: any) {
      toast({
        title: "Error",
        description: err.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  // ================= EDIT =================
  const handleEdit = (b: Berita & { gambarUrl?: string }) => {
    setEditing(b);
    setForm({
      judul: b.judul,
      isi: b.isi,
<<<<<<< HEAD
      tanggal: b.tanggal,
=======
      tanggal: toDateOnly(b.tanggal),
>>>>>>> 1ae9beba21cb8ee0d7e2729039616097cc979bd7
      gambar: null,
    });
    setShowForm(true);
  };

  // ================= UI =================
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">
          Kelola Berita
        </h1>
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

      {loading ? (
        <div className="text-center py-8">
          <p className="text-muted-foreground">Memuat data...</p>
        </div>
      ) : (
        <>
          {showForm && (
            <div className="bg-card rounded-xl p-6 shadow-sm border border-border space-y-4">
              <h3 className="font-bold text-foreground">
                {editing ? "Edit Berita" : "Tambah Berita"}
              </h3>

              <input
                type="text"
                placeholder="Judul berita"
                value={form.judul}
                onChange={(e) =>
                  setForm({ ...form, judul: e.target.value })
                }
                className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
              />

              <textarea
                placeholder="Isi berita"
                value={form.isi}
                onChange={(e) =>
                  setForm({ ...form, isi: e.target.value })
                }
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm min-h-[120px]"
              />

              <input
                type="date"
                value={form.tanggal}
                onChange={(e) =>
                  setForm({ ...form, tanggal: e.target.value })
                }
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
                    setForm({
                      ...form,
                      gambar: e.target.files?.[0] || null,
                    })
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
                    Gambar saat ini tersedia
                  </p>
                )}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={handleSave}
                  className="bg-navy text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:bg-navy-light"
                >
                  Simpan
                </button>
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
                  <th className="text-left p-4">Tanggal</th>
                  <th className="text-left p-4">Judul</th>
                  <th className="text-left p-4">Isi</th>
                  <th className="text-left p-4">
                    <Image size={16} />
                  </th>
                  <th className="text-right p-4">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {data.map((b) => (
                  <tr
                    key={b.id}
                    className="border-b border-border hover:bg-muted/30"
                  >
                    <td className="p-4 flex items-center gap-1">
                      <Calendar size={14} /> {b.tanggal}
                    </td>
                    <td className="p-4 font-medium">
                      {b.judul}
                    </td>
                    <td className="p-4 max-w-md truncate">
                      {b.isi}
                    </td>
                    <td className="p-4">
                      {b.gambarUrl ? (
                        <img
                          src={b.gambarUrl}
                          alt={b.judul}
                          className="w-12 h-12 rounded object-cover"
                        />
                      ) : (
                        <div className="w-12 h-12 rounded bg-muted flex items-center justify-center">
                          <Image size={16} />
                        </div>
                      )}
                    </td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => handleEdit(b)}
                        className="p-1.5 rounded hover:bg-navy/10 text-navy mr-1"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(b.id)}
                        className="p-1.5 rounded hover:bg-destructive/10 text-destructive"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
};

export default BeritaPage;