import { useState, useEffect } from "react";
import { klienAPI } from "@/lib/api-service";
import { Klien } from "@/lib/types";
import { Plus, Edit, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const KlienPage = () => {
  const [data, setData] = useState<Klien[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"ALL" | "BKD" | "BKA">("ALL");
  const [editing, setEditing] = useState<Klien | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ nama: "", type: "BKD" as Klien["type"], perkara: "", tanggalMasuk: "" });
  const { toast } = useToast();

  useEffect(() => {
    fetchKlien();
  }, []);

  const fetchKlien = async () => {
    try {
      setLoading(true);
      const result = await klienAPI.getAll();
      setData(result);
    } catch (error) {
      toast({ title: "Error", description: "Gagal memuat data klien", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const filtered = filter === "ALL" ? data : data.filter(k => k.type === filter);

  const handleSave = async () => {
    if (!form.nama || !form.perkara || !form.tanggalMasuk) { toast({ title: "Error", description: "Semua field wajib diisi", variant: "destructive" }); return; }
    try {
      if (editing) {
        await klienAPI.update(editing.id, form);
        toast({ title: "Berhasil", description: "Klien diperbarui" });
      } else {
        await klienAPI.create(form);
        toast({ title: "Berhasil", description: "Klien ditambahkan" });
      }
      await fetchKlien();
    } catch (error) {
      toast({ title: "Error", description: "Gagal menyimpan data", variant: "destructive" });
    }
    resetForm();
  };

  const handleDelete = async (id: string) => {
    try {
      await klienAPI.delete(id);
      toast({ title: "Berhasil", description: "Klien dihapus" });
      await fetchKlien();
    } catch (error) {
      toast({ title: "Error", description: "Gagal menghapus data", variant: "destructive" });
    }
  };
  const handleEdit = (k: Klien) => { setEditing(k); setForm({ nama: k.nama, type: k.type, perkara: k.perkara, tanggalMasuk: k.tanggalMasuk }); setShowForm(true); };
  const resetForm = () => { setForm({ nama: "", type: "BKD", perkara: "", tanggalMasuk: "" }); setEditing(null); setShowForm(false); };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">Kelola Klien</h1>
        <button onClick={() => { resetForm(); setShowForm(true); }} className="bg-navy text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-navy-light"><Plus size={16} /> Tambah</button>
      </div>
      <div className="flex gap-2">
        {(["ALL", "BKD", "BKA"] as const).map(f => (
          <button key={f} onClick={() => setFilter(f)} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === f ? "bg-navy text-primary-foreground" : "bg-muted text-foreground hover:bg-muted/80"}`}>{f === "ALL" ? "Semua" : f}</button>
        ))}
      </div>
      {showForm && (
        <div className="bg-card rounded-xl p-6 shadow-sm border border-border space-y-4">
          <h3 className="font-bold">{editing ? "Edit Klien" : "Tambah Klien"}</h3>
          <input placeholder="Nama" value={form.nama} onChange={e => setForm({ ...form, nama: e.target.value })} className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm" />
          <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value as Klien["type"] })} className="h-10 rounded-md border border-input bg-background px-3 text-sm">
            <option value="BKD">BKD (Dewasa)</option><option value="BKA">BKA (Anak)</option>
          </select>
          <input placeholder="Perkara" value={form.perkara} onChange={e => setForm({ ...form, perkara: e.target.value })} className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm" />
          <input type="date" value={form.tanggalMasuk} onChange={e => setForm({ ...form, tanggalMasuk: e.target.value })} className="h-10 rounded-md border border-input bg-background px-3 text-sm" />
          <div className="flex gap-2">
            <button onClick={handleSave} className="bg-navy text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:bg-navy-light">Simpan</button>
            <button onClick={resetForm} className="bg-muted text-foreground px-4 py-2 rounded-lg text-sm font-medium">Batal</button>
          </div>
        </div>
      )}
      {loading ? (
        <div className="bg-card rounded-xl shadow-sm border border-border p-8 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-navy mx-auto mb-3"></div>
            <p className="text-muted-foreground">Memuat data...</p>
          </div>
        </div>
      ) : (
        <div className="bg-card rounded-xl shadow-sm border border-border overflow-hidden">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-border bg-muted/50">
              <th className="text-left p-4 font-medium text-muted-foreground">Nama</th>
              <th className="text-left p-4 font-medium text-muted-foreground">Tipe</th>
              <th className="text-left p-4 font-medium text-muted-foreground">Perkara</th>
              <th className="text-left p-4 font-medium text-muted-foreground">Tgl Masuk</th>
              <th className="text-right p-4 font-medium text-muted-foreground">Aksi</th>
            </tr></thead>
            <tbody>{filtered.map(k => (
              <tr key={k.id} className="border-b border-border hover:bg-muted/30">
                <td className="p-4 font-medium text-foreground">{k.nama}</td>
                <td className="p-4"><span className={`px-2 py-1 rounded-full text-xs font-medium ${k.type === "BKD" ? "bg-navy/10 text-navy" : "bg-gold/20 text-gold"}`}>{k.type}</span></td>
                <td className="p-4 text-muted-foreground">{k.perkara}</td>
                <td className="p-4 text-muted-foreground">{k.tanggalMasuk}</td>
                <td className="p-4 text-right">
                  <button onClick={() => handleEdit(k)} className="p-1.5 rounded hover:bg-navy/10 text-navy mr-1"><Edit size={16} /></button>
                  <button onClick={() => handleDelete(k.id)} className="p-1.5 rounded hover:bg-destructive/10 text-destructive"><Trash2 size={16} /></button>
                </td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default KlienPage;
