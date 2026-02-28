import { useState, useEffect } from "react";
import { Pegawai } from "@/lib/types";
import { Plus, Edit, Trash2, User, Archive, Download } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiClient as axios } from "@/lib/api";

const PegawaiPage = () => {
  const [data, setData] = useState<
    (Pegawai & { zipFileName?: string; zipFileUrl?: string })[]
  >([]);
  const [editing, setEditing] = useState<
    (Pegawai & { zipFileName?: string; zipFileUrl?: string }) | null
  >(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    nama: "",
    jabatan: "",
    kategori: "Pejabat Struktural" as Pegawai["kategori"],
    foto: null as File | null,
    zip: null as File | null,
  });
  const { toast } = useToast();

  const API_URL = "http://localhost:5000/api/pegawai";

  const fetchData = async () => {
    try {
      const res = await axios.get(API_URL);
      const list = res.data.map((item: any) => ({
        ...item,
        zipFileName: item.zip_file_name,
        zipFileUrl: item.zip_file_path
          ? `${API_URL}/download/${item.id}`
          : null,
        foto: item.foto ? `http://localhost:5000/${item.foto}` : undefined,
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
    setForm({
      nama: "",
      jabatan: "",
      kategori: "Pejabat Struktural",
      foto: null,
      zip: null,
    });
    setEditing(null);
    setShowForm(false);
  };

  const handleSave = async () => {
    if (!form.nama || !form.jabatan) {
      toast({
        title: "Error",
        description: "Semua field wajib diisi",
        variant: "destructive",
      });
      return;
    }

    try {
      const formData = new FormData();
      formData.append("nama", form.nama);
      formData.append("jabatan", form.jabatan);
      formData.append("kategori", form.kategori);
      if (form.foto) {
        formData.append("foto", form.foto);
      }
      if (form.zip) {
        formData.append("zip", form.zip);
      }

      if (editing) {
        await axios.put(`${API_URL}/${editing.id}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast({ title: "Berhasil", description: "Pegawai diperbarui" });
      } else {
        await axios.post(API_URL, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast({ title: "Berhasil", description: "Pegawai ditambahkan" });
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

  const handleDelete = async (id: string | number) => {
    if (!confirm("Hapus pegawai ini?")) return;
    try {
      await axios.delete(`${API_URL}/${id}`);
      toast({ title: "Dihapus", description: "Pegawai berhasil dihapus" });
      fetchData();
    } catch (err: any) {
      toast({
        title: "Error",
        description: err.message,
        variant: "destructive",
      });
    }
  };

  const handleEdit = (
    p: Pegawai & { zipFileName?: string; zipFileUrl?: string },
  ) => {
    setEditing(p);
    setForm({
      nama: p.nama,
      jabatan: p.jabatan,
      kategori: p.kategori,
      foto: null,
      zip: null,
    });
    setShowForm(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">Kelola Pegawai</h1>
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
          <h3 className="font-bold text-foreground">
            {editing ? "Edit Pegawai" : "Tambah Pegawai"}
          </h3>
          <input
            placeholder="Nama"
            value={form.nama}
            onChange={(e) => setForm({ ...form, nama: e.target.value })}
            className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
          />
          <input
            placeholder="Jabatan"
            value={form.jabatan}
            onChange={(e) => setForm({ ...form, jabatan: e.target.value })}
            className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
          />
          <select
            value={form.kategori}
            onChange={(e) =>
              setForm({
                ...form,
                kategori: e.target.value as Pegawai["kategori"],
              })
            }
            className="h-10 rounded-md border border-input bg-background px-3 text-sm"
          >
            <option value="Pejabat Struktural">Pejabat Struktural</option>
            <option value="Fungsional Umum">Fungsional Umum</option>
            <option value="Pembimbing Kemasyarakatan">
              Pembimbing Kemasyarakatan
            </option>
          </select>
          <div>
            <label className="text-xs text-muted-foreground">
              Upload Foto (opsional)
            </label>
            <input
              accept="image/*"
              type="file"
              onChange={(e) =>
                setForm({ ...form, foto: e.target.files?.[0] || null })
              }
              className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
            />
            {form.foto && (
              <p className="text-xs mt-1 text-muted-foreground">
                Pilih foto: {form.foto.name}
              </p>
            )}
            {editing && !form.foto && editing.foto && (
              <div className="mt-2">
                <p className="text-xs text-muted-foreground">Foto sekarang:</p>
                <img
                  src={editing.foto}
                  alt="current"
                  className="w-16 h-16 rounded-full object-cover"
                />
              </div>
            )}
            <div className="mt-2">
              <label className="text-xs text-muted-foreground">
                Upload ZIP (SK, Surat Kenaikan Pangkat & Data Pribadi)
              </label>
              <input
                accept=".zip,application/zip"
                type="file"
                onChange={(e) =>
                  setForm({ ...form, zip: e.target.files?.[0] || null })
                }
                className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
              />
              {form.zip && (
                <p className="text-xs mt-1 text-muted-foreground">
                  Pilih: {form.zip.name}
                </p>
              )}
              {editing && !form.zip && editing.zipFileName && (
                <p className="text-xs mt-1 text-muted-foreground">
                  ZIP sekarang: {editing.zipFileName}
                </p>
              )}
            </div>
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
      <div className="bg-card rounded-xl shadow-sm border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="text-left p-4 font-medium text-muted-foreground">
                Foto
              </th>
              <th className="text-left p-4 font-medium text-muted-foreground">
                Nama
              </th>
              <th className="text-left p-4 font-medium text-muted-foreground">
                Jabatan
              </th>
              <th className="text-left p-4 font-medium text-muted-foreground">
                Kategori
              </th>
              <th className="text-left p-4 font-medium text-muted-foreground">
                Arsip
              </th>
              <th className="text-right p-4 font-medium text-muted-foreground">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody>
            {data.map((p) => (
              <tr
                key={p.id}
                className="border-b border-border hover:bg-muted/30"
              >
                <td className="p-4">
                  <div className="w-10 h-10 rounded-full bg-navy/10 flex items-center justify-center">
                    {p.foto ? (
                      <img
                        src={p.foto}
                        alt=""
                        className="w-full h-full rounded-full object-cover"
                      />
                    ) : (
                      <User size={18} className="text-navy/50" />
                    )}
                  </div>
                </td>
                <td className="p-4 font-medium text-foreground">{p.nama}</td>
                <td className="p-4 text-muted-foreground">{p.jabatan}</td>
                <td className="p-4">
                  <span className="px-2 py-1 rounded-full bg-navy/10 text-navy text-xs font-medium uppercase">
                    {p.kategori}
                  </span>
                </td>
                <td className="p-4 text-muted-foreground">
                  {p.zipFileUrl ? (
                    <a
                      href={p.zipFileUrl}
                      download={p.zipFileName}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center text-navy"
                    >
                      <Download size={16} />
                    </a>
                  ) : (
                    <span className="text-xs text-muted-foreground">-</span>
                  )}
                </td>
                <td className="p-4 text-right">
                  <button
                    onClick={() => handleEdit(p)}
                    className="p-1.5 rounded hover:bg-navy/10 text-navy mr-1"
                  >
                    <Edit size={16} />
                  </button>
                  <button
                    onClick={() => handleDelete(p.id)}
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
    </div>
  );
};

export default PegawaiPage;
