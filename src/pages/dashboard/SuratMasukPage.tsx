import { useState } from "react";
import { dummySuratMasuk } from "@/lib/dummy-data";
import { SuratMasuk } from "@/lib/types";
import { Plus, Edit, Trash2, MailOpen, Download } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const SuratMasukPage = () => {
  const [data, setData] = useState<(SuratMasuk & { fileName?: string; fileUrl?: string })[]>(dummySuratMasuk);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<(SuratMasuk & { fileName?: string; fileUrl?: string }) | null>(null);
  const [form, setForm] = useState({ tanggal: "", nomorSurat: "", suratDari: "", perihal: "", file: null as File | null });

  const { toast } = useToast();

  const resetForm = () => {
    setShowForm(false);
    setEditing(null);
    setForm({ tanggal: "", nomorSurat: "", suratDari: "", perihal: "", file: null });
  };

  const handleSave = () => {
    if (!form.tanggal || !form.nomorSurat || !form.suratDari || !form.perihal) {
      toast({ title: "Error", description: "Semua field wajib diisi", variant: "destructive" });
      return;
    }

    if (editing) {
      setData(prev =>
        prev.map(item => {
          if (item.id !== editing.id) return item;
          if (form.file) {
            if (item.fileUrl) URL.revokeObjectURL(item.fileUrl);
            const newUrl = URL.createObjectURL(form.file);
            return { ...item, tanggal: form.tanggal, nomorSurat: form.nomorSurat, suratDari: form.suratDari, perihal: form.perihal, fileName: form.file.name, fileUrl: newUrl };
          }
          return { ...item, tanggal: form.tanggal, nomorSurat: form.nomorSurat, suratDari: form.suratDari, perihal: form.perihal };
        })
      );
      toast({ title: "Berhasil", description: "Surat masuk diperbarui" });
      resetForm();
      return;
    }

    if (!form.file) {
      toast({ title: "Error", description: "File PDF wajib diunggah", variant: "destructive" });
      return;
    }

    const fileUrl = URL.createObjectURL(form.file);
    setData(d => [
      ...d,
      {
        id: String(Date.now()),
        tanggal: form.tanggal,
        nomorSurat: form.nomorSurat,
        suratDari: form.suratDari,
        perihal: form.perihal,
        createdAt: new Date().toISOString().slice(0, 10),
        fileName: form.file.name,
        fileUrl,
      },
    ]);
    toast({ title: "Berhasil", description: "Surat masuk ditambahkan" });
    resetForm();
  };

  const handleEdit = (s: (SuratMasuk & { fileName?: string; fileUrl?: string })) => {
    setEditing(s);
    setForm({ tanggal: s.tanggal, nomorSurat: s.nomorSurat, suratDari: s.suratDari, perihal: s.perihal, file: null });
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    const item = data.find(x => x.id === id);
    if (item?.fileUrl) URL.revokeObjectURL(item.fileUrl);
    setData(d => d.filter(x => x.id !== id));
    toast({ title: "Dihapus" });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2"><MailOpen size={24} /> Surat Masuk</h1>
        <button onClick={() => { resetForm(); setShowForm(true); }} className="bg-navy text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-navy-light"><Plus size={16} /> Tambah</button>
      </div>

      {showForm && (
        <div className="bg-card rounded-xl p-6 shadow-sm border border-border space-y-4">
          <h3 className="font-bold">{editing ? "Edit Surat Masuk" : "Tambah Surat Masuk"}</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-muted-foreground">Tanggal</label>
              <input type="date" value={form.tanggal} onChange={e => setForm({ ...form, tanggal: e.target.value })} className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm" />
            </div>
            <div>
              <label className="text-xs text-muted-foreground">Nomor Surat</label>
              <input value={form.nomorSurat} onChange={e => setForm({ ...form, nomorSurat: e.target.value })} className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm" placeholder="Nomor surat masuk" />
            </div>
            <div>
              <label className="text-xs text-muted-foreground">Surat Dari</label>
              <input value={form.suratDari} onChange={e => setForm({ ...form, suratDari: e.target.value })} className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm" placeholder="Pengirim surat" />
            </div>
            <div>
              <label className="text-xs text-muted-foreground">Upload PDF</label>
              <input accept="application/pdf" type="file" onChange={e => setForm({ ...form, file: e.target.files?.[0] || null })} className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm" />
              {form.file && <p className="text-xs mt-1 text-muted-foreground">Pilih: {form.file.name}</p>}
              {editing && !form.file && editing.fileName && <p className="text-xs mt-1 text-muted-foreground">File sekarang: {editing.fileName}</p>}
            </div>
          </div>
          <input placeholder="Perihal" value={form.perihal} onChange={e => setForm({ ...form, perihal: e.target.value })} className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm" />
          <div className="flex gap-2">
            <button onClick={handleSave} className="bg-navy text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:bg-navy-light">Simpan</button>
            <button onClick={resetForm} className="bg-muted text-foreground px-4 py-2 rounded-lg text-sm font-medium">Batal</button>
          </div>
        </div>
      )}

      <div className="bg-card rounded-xl shadow-sm border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="text-left p-4 font-medium text-muted-foreground">Nomor Surat</th>
              <th className="text-left p-4 font-medium text-muted-foreground">Tanggal</th>
              <th className="text-left p-4 font-medium text-muted-foreground">Dari</th>
              <th className="text-left p-4 font-medium text-muted-foreground">Perihal</th>
              <th className="text-left p-4 font-medium text-muted-foreground">PDF</th>
              <th className="text-right p-4 font-medium text-muted-foreground">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {data.map(s => (
              <tr key={s.id} className="border-b border-border hover:bg-muted/30">
                <td className="p-4 font-mono text-xs font-medium text-foreground">{s.nomorSurat}</td>
                <td className="p-4 text-muted-foreground">{s.tanggal}</td>
                <td className="p-4 text-muted-foreground">{s.suratDari}</td>
                <td className="p-4 text-muted-foreground">{s.perihal}</td>
                <td className="p-4 text-muted-foreground">
                  {s.fileUrl ? (
                    <a href={s.fileUrl} download={s.fileName} target="_blank" rel="noreferrer" title={s.fileName} className="inline-flex items-center text-navy">
                      <Download size={16} />
                    </a>
                  ) : <span className="text-xs text-muted-foreground">-</span>}
                </td>
                <td className="p-4 text-right">
                  <button onClick={() => handleEdit(s)} className="p-1.5 rounded hover:bg-navy/10 text-navy mr-1"><Edit size={16} /></button>
                  <button onClick={() => handleDelete(s.id)} className="p-1.5 rounded hover:bg-destructive/10 text-destructive"><Trash2 size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SuratMasukPage;
