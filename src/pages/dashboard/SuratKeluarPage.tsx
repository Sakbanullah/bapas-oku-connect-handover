import { useState } from "react";
import {
  dummySuratKeluar,
  dummyBukuSurat,
  dummyKodeTipe,
} from "@/lib/dummy-data";
import { SuratKeluar } from "@/lib/types";
import { Plus, Trash2, FileText, Edit, Download } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const SuratKeluarPage = () => {
  const [originalData] =
    useState<(SuratKeluar & { fileName?: string; fileUrl?: string })[]>(
      dummySuratKeluar,
    ); // simpan semua data asli
  const [data, setData] =
    useState<(SuratKeluar & { fileName?: string; fileUrl?: string })[]>(
      dummySuratKeluar,
    );
  const [bukuList] = useState(dummyBukuSurat);
  const [kodeTipeList] = useState(dummyKodeTipe);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<
    (SuratKeluar & { fileName?: string; fileUrl?: string }) | null
  >(null);
  const [form, setForm] = useState({
    tanggal: "",
    bukuId: "",
    kodeTipe: "",
    nomorUrut: "",
    alamatTujuan: "",
    perihal: "",
    file: null as File | null,
  });
  const { toast } = useToast();

  const selectedBuku = bukuList.find((b) => b.id === form.bukuId);
  const filteredKodeTipe = kodeTipeList.filter((k) => k.bukuId === form.bukuId);

  const autoSuggestNomor = () => {
    if (!selectedBuku) return "";
    const existing = data.filter((s) => s.bukuId === form.bukuId);
    const max = existing.reduce(
      (m, s) => Math.max(m, parseInt(s.nomorUrut) || 0),
      0,
    );
    return String(max + 1).padStart(4, "0");
  };

  const generateNomorSurat = () => {
    if (!selectedBuku || !form.kodeTipe || !form.nomorUrut) return "";
    return `WP.6.PAS.26-${selectedBuku.kode}.${form.kodeTipe}-${form.nomorUrut}`;
  };

  const resetForm = () => {
    setShowForm(false);
    setEditing(null);
    setForm({
      tanggal: "",
      bukuId: "",
      kodeTipe: "",
      nomorUrut: "",
      alamatTujuan: "",
      perihal: "",
      file: null,
    });
  };

  const handleSave = () => {
    if (
      !form.tanggal ||
      !form.bukuId ||
      !form.kodeTipe ||
      !form.nomorUrut ||
      !form.alamatTujuan ||
      !form.perihal
    ) {
      toast({
        title: "Error",
        description: "Semua field wajib diisi",
        variant: "destructive",
      });
      return;
    }
    const nomor = generateNomorSurat();
    if (!editing) {
      if (!form.file) {
        toast({
          title: "Error",
          description: "File PDF wajib diunggah",
          variant: "destructive",
        });
        return;
      }
      if (data.some((s) => s.nomorSurat === nomor)) {
        toast({
          title: "Error",
          description: "Nomor surat sudah ada!",
          variant: "destructive",
        });
        return;
      }
      const fileUrl = URL.createObjectURL(form.file as File);
      setData((d) => [
        ...d,
        {
          id: String(Date.now()),
          tanggal: form.tanggal,
          nomorSurat: nomor,
          bukuId: form.bukuId,
          kodeTipe: form.kodeTipe,
          nomorUrut: form.nomorUrut,
          alamatTujuan: form.alamatTujuan,
          perihal: form.perihal,
          createdBy: "Petugas Surat",
          createdAt: new Date().toISOString().slice(0, 10),
          fileName: (form.file as File).name,
          fileUrl,
        },
      ]);
      toast({ title: "Berhasil", description: "Surat keluar ditambahkan" });
      resetForm();
      return;
    }

    // editing existing
    setData((prev) =>
      prev.map((item) => {
        if (item.id !== editing.id) return item;
        const newNomor = generateNomorSurat() || item.nomorSurat;
        if (form.file) {
          if (item.fileUrl) URL.revokeObjectURL(item.fileUrl);
          const newUrl = URL.createObjectURL(form.file);
          return {
            ...item,
            tanggal: form.tanggal,
            nomorSurat: newNomor,
            bukuId: form.bukuId,
            kodeTipe: form.kodeTipe,
            nomorUrut: form.nomorUrut,
            alamatTujuan: form.alamatTujuan,
            perihal: form.perihal,
            fileName: form.file.name,
            fileUrl: newUrl,
          };
        }
        return {
          ...item,
          tanggal: form.tanggal,
          nomorSurat: newNomor,
          bukuId: form.bukuId,
          kodeTipe: form.kodeTipe,
          nomorUrut: form.nomorUrut,
          alamatTujuan: form.alamatTujuan,
          perihal: form.perihal,
        };
      }),
    );
    toast({ title: "Berhasil", description: "Surat keluar diperbarui" });
    resetForm();
  };

  const handleEdit = (
    s: SuratKeluar & { fileName?: string; fileUrl?: string },
  ) => {
    setEditing(s);
    setForm({
      tanggal: s.tanggal,
      bukuId: s.bukuId,
      kodeTipe: s.kodeTipe,
      nomorUrut: s.nomorUrut,
      alamatTujuan: s.alamatTujuan,
      perihal: s.perihal,
      file: null,
    });
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    const item = data.find((x) => x.id === id);
    if (item?.fileUrl) URL.revokeObjectURL(item.fileUrl);
    setData((d) => d.filter((x) => x.id !== id));
    toast({ title: "Dihapus" });
  };

  const handleFilterBuku = (bukuId: string) => {
    if (bukuId === "all") {
      setData(originalData);
    } else {
      setData(originalData.filter((s) => s.bukuId === bukuId));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <FileText size={24} /> Surat Keluar
        </h1>
        <button
          onClick={() => {
            resetForm();
            setForm((f) => ({ ...f, nomorUrut: autoSuggestNomor() }));
            setShowForm(true);
          }}
          className="bg-navy text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-navy-light"
        >
          <Plus size={16} /> Tambah
        </button>
      </div>

      {/* Filter Buku */}
      <div className="w-56 mb-4">
        <label className="text-xs text-muted-foreground">Filter Buku</label>
        <select
          defaultValue="all"
          onChange={(e) => handleFilterBuku(e.target.value)}
          className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
        >
          <option value="all">Semua Buku</option>
          {bukuList.map((b) => (
            <option key={b.id} value={b.id}>
              {b.kode} - {b.nama}
            </option>
          ))}
        </select>
      </div>

      {showForm && (
        <div className="bg-card rounded-xl p-6 shadow-sm border border-border space-y-4">
          <h3 className="font-bold">
            {editing ? "Edit Surat Keluar" : "Tambah Surat Keluar"}
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-muted-foreground">Tanggal</label>
              <input
                type="date"
                value={form.tanggal}
                onChange={(e) => setForm({ ...form, tanggal: e.target.value })}
                className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground">
                Buku Surat
              </label>
              <select
                value={form.bukuId}
                onChange={(e) =>
                  setForm({
                    ...form,
                    bukuId: e.target.value,
                    kodeTipe: "",
                    nomorUrut: "",
                  })
                }
                className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
              >
                <option value="">Pilih Buku</option>
                {bukuList.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.kode} - {b.nama}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs text-muted-foreground">Kode Tipe</label>
              <select
                value={form.kodeTipe}
                onChange={(e) => setForm({ ...form, kodeTipe: e.target.value })}
                className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
                disabled={!form.bukuId}
              >
                <option value="">Pilih Kode</option>
                {filteredKodeTipe.map((k) => (
                  <option key={k.id} value={k.kode}>
                    {k.kode} - {k.nama}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs text-muted-foreground">
                Nomor Urut
              </label>
              <input
                value={form.nomorUrut}
                onChange={(e) =>
                  setForm({ ...form, nomorUrut: e.target.value })
                }
                className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
                placeholder="Auto: klik buku dulu"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground">
                Upload PDF
              </label>
              <input
                accept="application/pdf"
                type="file"
                onChange={(e) =>
                  setForm({ ...form, file: e.target.files?.[0] || null })
                }
                className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
              />
              {form.file && (
                <p className="text-xs mt-1 text-muted-foreground">
                  Pilih: {form.file.name}
                </p>
              )}
              {editing && !form.file && editing.fileName && (
                <p className="text-xs mt-1 text-muted-foreground">
                  File sekarang: {editing.fileName}
                </p>
              )}
            </div>
          </div>
          {generateNomorSurat() && (
            <p className="text-sm bg-muted p-3 rounded-lg">
              Nomor:{" "}
              <strong className="text-foreground">
                {generateNomorSurat()}
              </strong>
            </p>
          )}
          <input
            placeholder="Alamat tujuan"
            value={form.alamatTujuan}
            onChange={(e) => setForm({ ...form, alamatTujuan: e.target.value })}
            className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
          />
          <input
            placeholder="Perihal"
            value={form.perihal}
            onChange={(e) => setForm({ ...form, perihal: e.target.value })}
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
                Nomor Surat
              </th>
              <th className="text-left p-4 font-medium text-muted-foreground">
                Tanggal
              </th>
              <th className="text-left p-4 font-medium text-muted-foreground">
                Tujuan
              </th>
              <th className="text-left p-4 font-medium text-muted-foreground">
                Perihal
              </th>
              <th className="text-left p-4 font-medium text-muted-foreground">
                PDF
              </th>
              <th className="text-right p-4 font-medium text-muted-foreground">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody>
            {data.map((s) => (
              <tr
                key={s.id}
                className="border-b border-border hover:bg-muted/30"
              >
                <td className="p-4 font-mono text-xs font-medium text-foreground">
                  {s.nomorSurat}
                </td>
                <td className="p-4 text-muted-foreground">{s.tanggal}</td>
                <td className="p-4 text-muted-foreground">{s.alamatTujuan}</td>
                <td className="p-4 text-muted-foreground">{s.perihal}</td>
                <td className="p-4 text-muted-foreground">
                  {s.fileUrl ? (
                    <a
                      href={s.fileUrl}
                      download={s.fileName}
                      target="_blank"
                      rel="noreferrer"
                      title={s.fileName}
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
                    onClick={() => handleEdit(s)}
                    className="p-1.5 rounded hover:bg-navy/10 text-navy mr-1"
                  >
                    <Edit size={16} />
                  </button>
                  <button
                    onClick={() => handleDelete(s.id)}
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

export default SuratKeluarPage;
