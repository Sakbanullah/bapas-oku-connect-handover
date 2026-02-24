import { useState } from "react";
import { dummySuratMasuk, dummyBukuSurat } from "@/lib/dummy-data";
import { SuratMasuk } from "@/lib/types";
import { Plus, Trash2, MailOpen } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const SuratMasukPage = () => {
  const [data, setData] = useState<SuratMasuk[]>(dummySuratMasuk);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ tanggal: "", nomorSurat: "", suratDari: "", perihal: "", bukuId: "" });
  const { toast } = useToast();

  const handleSave = () => {
    if (!form.tanggal || !form.nomorSurat || !form.suratDari || !form.perihal || !form.bukuId) {
      toast({ title: "Error", description: "Semua field wajib diisi", variant: "destructive" }); return;
    }
    setData(d => [...d, { id: String(Date.now()), ...form, createdAt: new Date().toISOString().slice(0, 10) }]);
    toast({ title: "Berhasil", description: "Surat masuk ditambahkan" });
    setShowForm(false);
    setForm({ tanggal: "", nomorSurat: "", suratDari: "", perihal: "", bukuId: "" });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2"><MailOpen size={24} /> Surat Masuk</h1>
        <button onClick={() => setShowForm(true)} className="bg-navy text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-navy-light"><Plus size={16} /> Tambah</button>
      </div>
      {showForm && (
        <div className="bg-card rounded-xl p-6 shadow-sm border border-border space-y-4">
          <h3 className="font-bold">Tambah Surat Masuk</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div><label className="text-xs text-muted-foreground">Tanggal</label><input type="date" value={form.tanggal} onChange={e => setForm({ ...form, tanggal: e.target.value })} className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm" /></div>
            <div><label className="text-xs text-muted-foreground">Nomor Surat</label><input value={form.nomorSurat} onChange={e => setForm({ ...form, nomorSurat: e.target.value })} className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm" placeholder="Nomor surat masuk" /></div>
            <div><label className="text-xs text-muted-foreground">Surat Dari</label><input value={form.suratDari} onChange={e => setForm({ ...form, suratDari: e.target.value })} className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm" placeholder="Pengirim surat" /></div>
            <div><label className="text-xs text-muted-foreground">Buku</label>
              <select value={form.bukuId} onChange={e => setForm({ ...form, bukuId: e.target.value })} className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm">
                <option value="">Pilih Buku</option>{dummyBukuSurat.map(b => <option key={b.id} value={b.id}>{b.kode} - {b.nama}</option>)}
              </select>
            </div>
          </div>
          <input placeholder="Perihal" value={form.perihal} onChange={e => setForm({ ...form, perihal: e.target.value })} className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm" />
          <div className="flex gap-2">
            <button onClick={handleSave} className="bg-navy text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:bg-navy-light">Simpan</button>
            <button onClick={() => setShowForm(false)} className="bg-muted text-foreground px-4 py-2 rounded-lg text-sm font-medium">Batal</button>
          </div>
        </div>
      )}
      <div className="bg-card rounded-xl shadow-sm border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-border bg-muted/50">
            <th className="text-left p-4 font-medium text-muted-foreground">Nomor Surat</th>
            <th className="text-left p-4 font-medium text-muted-foreground">Tanggal</th>
            <th className="text-left p-4 font-medium text-muted-foreground">Dari</th>
            <th className="text-left p-4 font-medium text-muted-foreground">Perihal</th>
            <th className="text-right p-4 font-medium text-muted-foreground">Aksi</th>
          </tr></thead>
          <tbody>{data.map(s => (
            <tr key={s.id} className="border-b border-border hover:bg-muted/30">
              <td className="p-4 font-mono text-xs font-medium text-foreground">{s.nomorSurat}</td>
              <td className="p-4 text-muted-foreground">{s.tanggal}</td>
              <td className="p-4 text-muted-foreground">{s.suratDari}</td>
              <td className="p-4 text-muted-foreground">{s.perihal}</td>
              <td className="p-4 text-right"><button onClick={() => { setData(d => d.filter(x => x.id !== s.id)); toast({ title: "Dihapus" }); }} className="p-1.5 rounded hover:bg-destructive/10 text-destructive"><Trash2 size={16} /></button></td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  );
};

export default SuratMasukPage;
