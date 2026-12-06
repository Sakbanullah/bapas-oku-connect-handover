import { useEffect, useState } from "react";
import { Plus, Edit, Trash2, Image } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiClient as axios } from "@/lib/api";
import { SurveyCarouselItem } from "@/lib/types";
import ConfirmActionDialog from "@/components/dashboard/ConfirmActionDialog";
import ImageLightbox from "@/components/dashboard/ImageLightbox";

const SurveyCarouselPage = () => {
  const [data, setData] = useState<
    (SurveyCarouselItem & { gambarUrl?: string })[]
  >([]);
  const [editing, setEditing] = useState<
    (SurveyCarouselItem & { gambarUrl?: string }) | null
  >(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    judul: "",
    gambar: null as File | null,
  });
  const { toast } = useToast();
  const [previewImage, setPreviewImage] = useState<{
    src: string;
    alt: string;
  } | null>(null);

  const API_URL = "/api/survey-carousel";

  const fetchData = async () => {
    try {
      const res = await axios.get(API_URL);
      const result = Array.isArray(res.data) ? res.data : [];
      const mapped = result.map((item: SurveyCarouselItem) => ({
        ...item,
        id: String(item.id),
        gambarUrl: item.gambar ? "/" + item.gambar.replace(/\\/g, "/") : "",
      }));
      setData(mapped);
    } catch (err: any) {
      console.error(err);
      toast({
        title: "Error",
        description: "Gagal mengambil data survei",
        variant: "destructive",
      });
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const resetForm = () => {
    setForm({ judul: "", gambar: null });
    setEditing(null);
    setShowForm(false);
  };

  const handleSave = async () => {
    if (!editing && !form.gambar) {
      toast({
        title: "Error",
        description: "Gambar wajib diunggah",
        variant: "destructive",
      });
      return;
    }

    try {
      const formData = new FormData();
      formData.append("judul", form.judul);
      if (form.gambar) formData.append("gambar", form.gambar);

      if (editing) {
        await axios.put(`${API_URL}/${editing.id}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast({ title: "Berhasil", description: "Data survei diperbarui" });
      } else {
        await axios.post(API_URL, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast({ title: "Berhasil", description: "Data survei ditambahkan" });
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

  const handleDelete = async (id: string | number) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      toast({ title: "Berhasil", description: "Gambar survei dihapus" });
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

  const handleEdit = (item: SurveyCarouselItem & { gambarUrl?: string }) => {
    setEditing(item);
    setForm({
      judul: item.judul || "",
      gambar: null,
    });
    setShowForm(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Kelola Carousel Survei
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            3 gambar terbaru akan tampil otomatis di halaman utama.
          </p>
        </div>
        <button
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
          className="bg-navy text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-navy-light transition-colors"
        >
          <Plus size={16} /> Tambah Gambar
        </button>
      </div>

      {showForm && (
        <div className="bg-card rounded-xl p-6 shadow-sm border border-border space-y-4">
          <h3 className="font-bold text-foreground">
            {editing ? "Edit Gambar Survei" : "Tambah Gambar Survei"}
          </h3>
          <input
            type="text"
            placeholder="Judul (opsional)"
            value={form.judul}
            onChange={(e) => setForm({ ...form, judul: e.target.value })}
            className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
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
                Gambar sekarang masih digunakan
              </p>
            )}
          </div>
          <div className="flex gap-2">
            {editing ? (
              <ConfirmActionDialog
                title="Konfirmasi Simpan"
                description="Apakah Anda yakin ingin menyimpan perubahan data survei ini?"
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
                  Judul
                </th>
              <th className="text-left p-4 font-medium text-muted-foreground">
                <Image size={16} />
              </th>
              <th className="text-right p-4 font-medium text-muted-foreground">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <tr
                key={item.id}
                className="border-b border-border hover:bg-muted/30"
              >
                <td className="p-4 font-medium text-foreground">
                  {index + 1}
                </td>
                <td className="p-4 font-medium text-foreground">
                  {item.judul || "-"}
                </td>
                <td className="p-4">
                  {item.gambarUrl ? (
                    <button
                      type="button"
                      onClick={() =>
                        setPreviewImage({
                          src: item.gambarUrl!,
                          alt: item.judul || "Survei",
                        })
                      }
                      className="inline-block"
                    >
                      <img
                        src={item.gambarUrl}
                        alt={item.judul || "Survei"}
                        className="w-14 h-14 rounded object-cover transition hover:scale-110"
                      />
                    </button>
                  ) : (
                    <div className="w-14 h-14 rounded bg-muted flex items-center justify-center">
                      <Image size={16} className="text-muted-foreground" />
                    </div>
                  )}
                </td>
                <td className="p-4 text-right">
                  <button
                    onClick={() => handleEdit(item)}
                    className="p-1.5 rounded hover:bg-navy/10 text-navy mr-1"
                  >
                    <Edit size={16} />
                  </button>
                  <ConfirmActionDialog
                    title="Konfirmasi Hapus"
                    description="Apakah Anda yakin ingin menghapus gambar survei ini?"
                    onConfirm={() => handleDelete(item.id)}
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
            {data.length === 0 && (
              <tr>
                <td
                  colSpan={4}
                  className="p-6 text-center text-muted-foreground"
                >
                  Belum ada gambar survei yang diunggah.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {false && previewImage && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Preview gambar survei"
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
        ariaLabel="Preview gambar survei"
      />
    </div>
  );
};

export default SurveyCarouselPage;
