import { useState, useEffect } from "react";
import { KodeTipe } from "@/lib/types";
import { Plus, Edit, Trash2, Tag } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const API_URL = "http://localhost:5000/api/tipe-surat"; // use new alias to match dump and backend
const API_BUKU_URL = "http://localhost:5000/api/bukusurat";

interface BukuSurat {
  id: string;
  kode: string;
  nama: string;
}

const KodeTipePage = () => {
  const [data, setData] = useState<KodeTipe[]>([]);
  const [bukuData, setBukuData] = useState<BukuSurat[]>([]);
  const [bukuFilter, setBukuFilter] = useState<string>("ALL");
  const [editing, setEditing] = useState<KodeTipe | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ bukuId: "", kode: "", nama: "" });
  const { toast } = useToast();

  // ==============================
  // 🔥 LOAD DATA KODE TIPE
  // ==============================
  const loadData = async () => {
    try {
      const res = await fetch(API_URL);
      const result = await res.json();

      const mapped = result.map((item: any) => ({
        id: String(item.id),
        bukuId: item.buku_kode,
        kode: item.kode,
        nama: item.nama,
      }));

      setData(mapped);
    } catch (error) {
      toast({
        title: "Error",
        description: "Gagal mengambil data kode tipe",
        variant: "destructive",
      });
    }
  };

  // ==============================
  // 🔥 LOAD DATA BUKU SURAT
  // ==============================
  const loadBuku = async () => {
    try {
      const res = await fetch(API_BUKU_URL);
      const result = await res.json();

      const mapped = result.map((b: any) => ({
        id: String(b.id),
        kode: b.kode,
        nama: b.nama,
      }));
      setBukuData(mapped);
    } catch (error) {
      toast({
        title: "Error",
        description: "Gagal mengambil data buku surat",
        variant: "destructive",
      });
    }
  };

  useEffect(() => {
    loadData();
    loadBuku();
  }, []);

  // ==============================
  // 🔥 SIMPAN (POST / PUT)
  // ==============================
  const handleSave = async () => {
    if (!form.bukuId || !form.kode || !form.nama) {
      toast({
        title: "Error",
        description: "Semua field wajib diisi",
        variant: "destructive",
      });
      return;
    }

    try {
      if (editing) {
        await fetch(`${API_URL}/${editing.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            buku_kode: form.bukuId,
            kode: form.kode,
            nama: form.nama,
          }),
        });

        toast({ title: "Berhasil", description: "Data diupdate" });
      } else {
        await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            buku_kode: form.bukuId,
            kode: form.kode,
            nama: form.nama,
          }),
        });

        toast({ title: "Berhasil", description: "Kode tipe ditambahkan" });
      }

      loadData();
      resetForm();
    } catch (error) {
      toast({
        title: "Error",
        description: "Gagal menyimpan data",
        variant: "destructive",
      });
    }
  };

  // ==============================
  // 🔥 DELETE
  // ==============================
  const handleDelete = async (id: string) => {
    try {
      await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      toast({ title: "Dihapus" });
      loadData();
    } catch (error) {
      toast({
        title: "Error",
        description: "Gagal menghapus data",
        variant: "destructive",
      });
    }
  };

  const handleEdit = (k: KodeTipe) => {
    setEditing(k);
    setForm({ bukuId: k.bukuId, kode: k.kode, nama: k.nama });
    setShowForm(true);
  };

  const resetForm = () => {
    setForm({ bukuId: "", kode: "", nama: "" });
    setEditing(null);
    setShowForm(false);
  };

  // ==============================
  // 🔥 FILTER DATA
  // ==============================
  const displayedData = data.filter((k) =>
    bukuFilter === "ALL" ? true : k.bukuId === bukuFilter,
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <Tag size={24} /> Master Kode Tipe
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

      {/* FILTER */}
      <div className="w-72">
        <label className="text-xs text-muted-foreground">Filter Buku</label>
        <select
          value={bukuFilter}
          onChange={(e) => setBukuFilter(e.target.value)}
          className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
        >
          <option value="ALL">Semua Buku</option>
          {bukuData.map((b) => (
            <option key={b.id} value={b.kode}>
              {b.kode} - {b.nama}
            </option>
          ))}
        </select>
      </div>

      {/* FORM */}
      {showForm && (
        <div className="bg-card rounded-xl p-6 shadow-sm border border-border space-y-4">
          <h3 className="font-bold">{editing ? "Edit" : "Tambah"} Kode Tipe</h3>

          <select
            value={form.bukuId}
            onChange={(e) => setForm({ ...form, bukuId: e.target.value })}
            className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
          >
            <option value="">Pilih Buku Surat</option>
            {bukuData.map((b) => (
              <option key={b.id} value={b.kode}>
                {b.kode} - {b.nama}
              </option>
            ))}
          </select>

          <input
            placeholder="Kode (cth: 01.01)"
            value={form.kode}
            onChange={(e) => setForm({ ...form, kode: e.target.value })}
            className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
          />

          <input
            placeholder="Nama tipe"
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

      {/* TABLE */}
      <div className="bg-card rounded-xl shadow-sm border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="text-left p-4 font-medium text-muted-foreground">
                Buku
              </th>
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
            {displayedData.map((k) => {
              const buku = bukuData.find((b) => b.id === k.bukuId);
              return (
                <tr
                  key={k.id}
                  className="border-b border-border hover:bg-muted/30"
                >
                  <td className="p-4 font-mono text-xs text-foreground">
                    {buku?.kode || k.bukuId}
                  </td>
                  <td className="p-4 font-mono text-xs font-medium text-foreground">
                    {k.kode}
                  </td>
                  <td className="p-4 text-muted-foreground">{k.nama}</td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => handleEdit(k)}
                      className="p-1.5 rounded hover:bg-navy/10 text-navy mr-1"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(k.id)}
                      className="p-1.5 rounded hover:bg-destructive/10 text-destructive"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default KodeTipePage;
