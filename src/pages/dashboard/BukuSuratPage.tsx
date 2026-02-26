import { useState, useEffect } from "react";
import { BukuSurat } from "@/lib/types";
import { Plus, Edit, Trash2, BookOpen } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const API_URL = "http://localhost:5000/api/bukusurat"; // ganti sesuai backend

const BukuSuratPage = () => {
  const [data, setData] = useState<BukuSurat[]>([]);
  const [bukuFilter, setBukuFilter] = useState<string>("ALL");
  const [editing, setEditing] = useState<BukuSurat | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ nama: "", kode: "" });
  const { toast } = useToast();

  // ambil data dari backend
  const fetchData = async () => {
    try {
      const res = await fetch(API_URL);
      const json = await res.json();
      setData(json);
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
        const res = await fetch(`${API_URL}/${editing.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
        const updated = await res.json();
        setData((d) => d.map((b) => (b.id === editing.id ? updated : b)));
        toast({ title: "Berhasil", description: "Buku diperbarui" });
      } else {
        // create
        const res = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
        const newBuku = await res.json();
        setData((d) => [newBuku, ...d]);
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

  const handleDelete = async (id: string) => {
    try {
      await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      setData((d) => d.filter((b) => b.id !== id));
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
  const displayedData = data.filter((b) =>
    bukuFilter === "ALL" ? true : String(b.id) === bukuFilter,
  );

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
            {displayedData.map((b) => (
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
    </div>
  );
};

export default BukuSuratPage;
