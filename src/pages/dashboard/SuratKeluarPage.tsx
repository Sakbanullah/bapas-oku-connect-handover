import { useState } from "react";
import { dummySuratKeluar, dummyBukuSurat, dummyKodeTipe } from "@/lib/dummy-data";
import { SuratKeluar } from "@/lib/types";
import { Plus, Trash2, FileText } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const SuratKeluarPage = () => {
  const [data, setData] = useState<SuratKeluar[]>(dummySuratKeluar);
  const [bukuList] = useState(dummyBukuSurat);
  const [kodeTipeList] = useState(dummyKodeTipe);
  const [bukuFilter, setBukuFilter] = useState<string>("ALL");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ tanggal: "", bukuId: "", kodeTipe: "", nomorUrut: "", alamatTujuan: "", perihal: "" });
  const { toast } = useToast();

  const selectedBuku = bukuList.find(b => b.id === form.bukuId);
  const filteredKodeTipe = kodeTipeList.filter(k => k.bukuId === form.bukuId);

  const autoSuggestNomor = () => {
    if (!selectedBuku) return "";
    const existing = data.filter(s => s.bukuId === form.bukuId);
    const max = existing.reduce((m, s) => Math.max(m, parseInt(s.nomorUrut) || 0), 0);
    return String(max + 1).padStart(4, "0");
  };

  const generateNomorSurat = () => {
    if (!selectedBuku || !form.kodeTipe || !form.nomorUrut) return "";
    return `WP.6.PAS.26-${selectedBuku.kode}.${form.kodeTipe}-${form.nomorUrut}`;
  };

  const handleSave = () => {
    if (!form.tanggal || !form.bukuId || !form.kodeTipe || !form.nomorUrut || !form.alamatTujuan || !form.perihal) {
      toast({ title: "Error", description: "Semua field wajib diisi", variant: "destructive" }); return;
    }
    const nomor = generateNomorSurat();
    if (data.some(s => s.nomorSurat === nomor)) {
      toast({ title: "Error", description: "Nomor surat sudah ada!", variant: "destructive" }); return;
    }
    setData(d => [...d, { id: String(Date.now()), tanggal: form.tanggal, nomorSurat: nomor, bukuId: form.bukuId, kodeTipe: form.kodeTipe, nomorUrut: form.nomorUrut, alamatTujuan: form.alamatTujuan, perihal: form.perihal, createdBy: "Petugas Surat", createdAt: new Date().toISOString().slice(0, 10) }]);
    toast({ title: "Berhasil", description: "Surat keluar ditambahkan" });
    setShowForm(false);
    setForm({ tanggal: "", bukuId: "", kodeTipe: "", nomorUrut: "", alamatTujuan: "", perihal: "" });
  };

  // data setelah difilter berdasarkan pilihan buku (master buku)
  const displayedData = data.filter(s => bukuFilter === "ALL" ? true : s.bukuId === bukuFilter);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2"><FileText size={24} /> Surat Keluar</h1>
        <button onClick={() => { setShowForm(true); setForm(f => ({ ...f, nomorUrut: autoSuggestNomor() })); }} className="bg-navy text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-navy-light"><Plus size={16} /> Tambah</button>
      </div>
      <div className="w-56">
        <label className="text-xs text-muted-foreground">Filter Buku</label>
        <select value={bukuFilter} onChange={e => setBukuFilter(e.target.value)} className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm">
          <option value="ALL">Semua Buku</option>
          {bukuList.map(b => <option key={b.id} value={b.id}>{b.kode} - {b.nama}</option>)}
        </select>
      </div>
      {showForm && (
        <div className="bg-card rounded-xl p-6 shadow-sm border border-border space-y-4">
          <h3 className="font-bold">Tambah Surat Keluar</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div><label className="text-xs text-muted-foreground">Tanggal</label><input type="date" value={form.tanggal} onChange={e => setForm({ ...form, tanggal: e.target.value })} className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm" /></div>
            <div><label className="text-xs text-muted-foreground">Buku Surat</label>
              <select value={form.bukuId} onChange={e => setForm({ ...form, bukuId: e.target.value, kodeTipe: "", nomorUrut: "" })} className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm">
                <option value="">Pilih Buku</option>{bukuList.map(b => <option key={b.id} value={b.id}>{b.kode} - {b.nama}</option>)}
              </select>
            </div>
            <div><label className="text-xs text-muted-foreground">Kode Tipe</label>
              <select value={form.kodeTipe} onChange={e => setForm({ ...form, kodeTipe: e.target.value })} className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm" disabled={!form.bukuId}>
                <option value="">Pilih Kode</option>{filteredKodeTipe.map(k => <option key={k.id} value={k.kode}>{k.kode} - {k.nama}</option>)}
              </select>
            </div>
            <div><label className="text-xs text-muted-foreground">Nomor Urut</label><input value={form.nomorUrut} onChange={e => setForm({ ...form, nomorUrut: e.target.value })} className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm" placeholder="Auto: klik buku dulu" /></div>
          </div>
          {generateNomorSurat() && <p className="text-sm bg-muted p-3 rounded-lg">Nomor: <strong className="text-foreground">{generateNomorSurat()}</strong></p>}
          <input placeholder="Alamat tujuan" value={form.alamatTujuan} onChange={e => setForm({ ...form, alamatTujuan: e.target.value })} className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm" />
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
            <th className="text-left p-4 font-medium text-muted-foreground">Tujuan</th>
            <th className="text-left p-4 font-medium text-muted-foreground">Perihal</th>
            <th className="text-right p-4 font-medium text-muted-foreground">Aksi</th>
          </tr></thead>
          <tbody>{displayedData.map(s => (
            <tr key={s.id} className="border-b border-border hover:bg-muted/30">
              <td className="p-4 font-mono text-xs font-medium text-foreground">{s.nomorSurat}</td>
              <td className="p-4 text-muted-foreground">{s.tanggal}</td>
              <td className="p-4 text-muted-foreground">{s.alamatTujuan}</td>
              <td className="p-4 text-muted-foreground">{s.perihal}</td>
              <td className="p-4 text-right"><button onClick={() => { setData(d => d.filter(x => x.id !== s.id)); toast({ title: "Dihapus" }); }} className="p-1.5 rounded hover:bg-destructive/10 text-destructive"><Trash2 size={16} /></button></td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  );
};

export default SuratKeluarPage;
