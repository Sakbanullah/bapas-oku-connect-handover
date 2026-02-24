import { useState } from "react";
import { dummyBerita } from "@/lib/dummy-data";
import { Berita } from "@/lib/types";
import { Plus, Edit, Trash2, Calendar } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const BeritaPage = () => {
  const [data, setData] = useState<Berita[]>(dummyBerita);
  const [editing, setEditing] = useState<Berita | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ judul: "", isi: "", tanggal: "" });
  const { toast } = useToast();

  const handleSave = () => {
    if (!form.judul || !form.isi || !form.tanggal) { toast({ title: "Error", description: "Semua field wajib diisi", variant: "destructive" }); return; }
    if (editing) {
      setData(d => d.map(b => b.id === editing.id ? { ...b, ...form } : b));
      toast({ title: "Berhasil", description: "Berita diperbarui" });
    } else {
      setData(d => [...d, { id: String(Date.now()), ...form, gambar: "", createdBy: "Admin" }]);
      toast({ title: "Berhasil", description: "Berita ditambahkan" });
    }
    resetForm();
  };

  const handleDelete = (id: string) => {
    setData(d => d.filter(b => b.id !== id));
    toast({ title: "Dihapus", description: "Berita berhasil dihapus" });
  };

  const handleEdit = (b: Berita) => {
    setEditing(b);
    setForm({ judul: b.judul, isi: b.isi, tanggal: b.tanggal });
    setShowForm(true);
  };

  const resetForm = () => { setForm({ judul: "", isi: "", tanggal: "" }); setEditing(null); setShowForm(false); };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">Kelola Berita</h1>
        <button onClick={() => { resetForm(); setShowForm(true); }} className="bg-navy text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-navy-light transition-colors">
          <Plus size={16} /> Tambah Berita
        </button>
      </div>

      {showForm && (
        <div className="bg-card rounded-xl p-6 shadow-sm border border-border space-y-4">
          <h3 className="font-bold text-foreground">{editing ? "Edit Berita" : "Tambah Berita"}</h3>
          <input type="text" placeholder="Judul berita" value={form.judul} onChange={e => setForm({ ...form, judul: e.target.value })} className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm" />
          <textarea placeholder="Isi berita" value={form.isi} onChange={e => setForm({ ...form, isi: e.target.value })} className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm min-h-[120px]" />
          <input type="date" value={form.tanggal} onChange={e => setForm({ ...form, tanggal: e.target.value })} className="h-10 rounded-md border border-input bg-background px-3 text-sm" />
          <div className="flex gap-2">
            <button onClick={handleSave} className="bg-navy text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:bg-navy-light">Simpan</button>
            <button onClick={resetForm} className="bg-muted text-foreground px-4 py-2 rounded-lg text-sm font-medium hover:bg-muted/80">Batal</button>
          </div>
        </div>
      )}

      <div className="bg-card rounded-xl shadow-sm border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-border bg-muted/50">
            <th className="text-left p-4 font-medium text-muted-foreground">Judul</th>
            <th className="text-left p-4 font-medium text-muted-foreground">Tanggal</th>
            <th className="text-right p-4 font-medium text-muted-foreground">Aksi</th>
          </tr></thead>
          <tbody>
            {data.map(b => (
              <tr key={b.id} className="border-b border-border hover:bg-muted/30">
                <td className="p-4 font-medium text-foreground">{b.judul}</td>
                <td className="p-4 text-muted-foreground flex items-center gap-1"><Calendar size={14} />{b.tanggal}</td>
                <td className="p-4 text-right">
                  <button onClick={() => handleEdit(b)} className="p-1.5 rounded hover:bg-navy/10 text-navy mr-1"><Edit size={16} /></button>
                  <button onClick={() => handleDelete(b.id)} className="p-1.5 rounded hover:bg-destructive/10 text-destructive"><Trash2 size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BeritaPage;
