import { useState, useEffect } from "react";
import { Klien } from "@/lib/types";
import { Plus, Edit, Trash2, Search, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiClient as axios } from "@/lib/api";
import { formatDateToDmy } from "@/lib/date";
import ConfirmActionDialog from "@/components/dashboard/ConfirmActionDialog";
import { Input } from "@/components/ui/input";

type KlienForm = {
  nama: string;
  jenisKelamin: string;
  type: Klien["type"];
  tindakPidana: string;
  program: string;
  lamaPidana: string;
  ekspirasiAkhir: string;
  kelurahan: string;
  kecamatan: string;
  kabupaten: string;
  keterangan: string;
};

const createEmptyForm = (): KlienForm => ({
  nama: "",
  jenisKelamin: "",
  type: "BKD" as Klien["type"],
  tindakPidana: "",
  program: "",
  lamaPidana: "",
  ekspirasiAkhir: "",
  kelurahan: "",
  kecamatan: "",
  kabupaten: "",
  keterangan: "",
});

const KlienPage = () => {
  const [data, setData] = useState<Klien[]>([]);
  const [filter, setFilter] = useState<"ALL" | "BKD" | "BKA">("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [editing, setEditing] = useState<Klien | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<KlienForm>(createEmptyForm());
  const { toast } = useToast();

  const API_URL = "/api/klien";

  const formatDate = (value?: string | null) =>
    value ? value.split("T")[0] : "";

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // ✅ Tambahan: fetch data dari backend
  const fetchData = async () => {
    try {
      const res = await axios.get(API_URL); // ambil data dari backend
      // normalisasi field agar menggunakan camelCase
      const list = res.data.map((item: any) => ({
        ...item,
        jenisKelamin: item.jenis_kelamin ?? "",
        tindakPidana: item.tindak_pidana ?? "",
        program: item.program ?? "",
        lamaPidana: item.lama_pidana ?? "",
        ekspirasiAkhir: formatDate(item.ekspirasi_akhir),
        kelurahan: item.kelurahan ?? "",
        kecamatan: item.kecamatan ?? "",
        kabupaten: item.kabupaten ?? "",
        keterangan: item.keterangan ?? "",
      }));
      setData(list as Klien[]);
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

  const normalizedSearch = searchQuery.trim().toLowerCase();
  const filtered = (
    filter === "ALL" ? data : data.filter((k) => k.type === filter)
  ).filter((k) => k.nama.toLowerCase().includes(normalizedSearch));

  // ✅ Diubah: sekarang pakai API
  const handleSave = async () => {
    if (!form.nama.trim()) {
      toast({
        title: "Error",
        description: "Nama klien wajib diisi",
        variant: "destructive",
      });
      return;
    }

    try {
      const payload = {
        ...form,
        ekspirasiAkhir: form.ekspirasiAkhir || null,
      };
      if (editing) {
        await axios.put(`${API_URL}/${editing.id}`, payload);
        toast({ title: "Berhasil", description: "Klien diperbarui" });
      } else {
        await axios.post(API_URL, payload);
        toast({ title: "Berhasil", description: "Klien ditambahkan" });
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

  // ✅ Diubah: sekarang pakai API
  const handleDelete = async (id: string) => {
    try {
      const res = await axios.delete(`${API_URL}/${id}`);
      toast({
        title: "Dihapus",
        description: res.data?.message || "Klien berhasil dihapus",
      });
      fetchData();
    } catch (err: any) {
      toast({
        title: "Error",
        description: err.message,
        variant: "destructive",
      });
    }
  };

  const handleEdit = (k: Klien) => {
    setEditing(k);
    setForm({
      nama: k.nama,
      jenisKelamin: k.jenisKelamin,
      type: k.type,
      tindakPidana: k.tindakPidana,
      program: k.program,
      lamaPidana: k.lamaPidana,
      ekspirasiAkhir: k.ekspirasiAkhir,
      kelurahan: k.kelurahan,
      kecamatan: k.kecamatan,
      kabupaten: k.kabupaten,
      keterangan: k.keterangan,
    });
    setShowForm(true);
  };

  const resetForm = () => {
    setForm(createEmptyForm());
    setEditing(null);
    setShowForm(false);
  };

  // Pagination Logic
  const totalItems = filtered.length;
  const isShowAll = itemsPerPage === -1;
  const totalPages = isShowAll ? 1 : Math.ceil(totalItems / itemsPerPage);

  const startIndex = isShowAll ? 0 : (currentPage - 1) * itemsPerPage;
  const paginatedData = isShowAll
    ? filtered
    : filtered.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  // Reset to page 1 on filter change
  useEffect(() => {
    setCurrentPage(1);
  }, [filter, searchQuery]);

  const displayValue = (value: string) => (value ? value : "-");

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">Kelola Klien</h1>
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

      <div className="flex gap-2">
        {(["ALL", "BKD", "BKA"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === f
                ? "bg-navy text-primary-foreground"
                : "bg-muted text-foreground hover:bg-muted/80"
            }`}
          >
            {f === "ALL" ? "Semua" : f}
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-border bg-gradient-to-r from-background to-muted/30 p-4 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-foreground">
              Pencarian Klien
            </p>
            <p className="text-xs text-muted-foreground">
              Gunakan nama klien untuk mempersempit data yang tampil.
            </p>
          </div>
          <div className="flex w-full items-center gap-2 rounded-xl border border-border bg-background px-3 shadow-sm sm:max-w-md">
            <Search size={16} className="text-muted-foreground" />
            <Input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama klien..."
              className="border-0 bg-transparent px-0 shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="rounded-full p-1 text-muted-foreground transition hover:bg-muted hover:text-foreground"
                aria-label="Hapus pencarian klien"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Menampilkan <span className="font-semibold text-foreground">{totalItems}</span>{" "}
          klien{searchQuery ? ` untuk "${searchQuery}"` : ""}.
        </p>
      </div>

      {showForm && (
        <div className="bg-card rounded-xl p-6 shadow-sm border border-border space-y-4">
          <h3 className="font-bold">
            {editing ? "Edit Klien" : "Tambah Klien"}
          </h3>

          <div className="grid gap-4 md:grid-cols-2">
            <input
              placeholder="Nama"
              value={form.nama}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, nama: e.target.value }))
              }
              className="h-10 rounded-md border border-input bg-background px-3 text-sm"
            />

            <select
              value={form.jenisKelamin}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, jenisKelamin: e.target.value }))
              }
              className="h-10 rounded-md border border-input bg-background px-3 text-sm"
            >
              <option value="">Pilih Jenis Kelamin</option>
              <option value="L">Laki-laki</option>
              <option value="P">Perempuan</option>
            </select>

            <select
              value={form.type}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  type: e.target.value as Klien["type"],
                }))
              }
              className="h-10 rounded-md border border-input bg-background px-3 text-sm"
            >
              <option value="BKD">BKD (Dewasa)</option>
              <option value="BKA">BKA (Anak)</option>
            </select>

            <input
              placeholder="Tindak Pidana"
              value={form.tindakPidana}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, tindakPidana: e.target.value }))
              }
              className="h-10 rounded-md border border-input bg-background px-3 text-sm"
            />

            <select
              value={form.program}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, program: e.target.value }))
              }
              className="h-10 rounded-md border border-input bg-background px-3 text-sm"
            >
              <option value="">Pilih Program</option>
              <option value="ASIMILAI">ASIMILAI</option>
              <option value="ASMILIASI RUMAH">ASMILIASI RUMAH</option>
              <option value="PB">PB</option>
              <option value="CMB">CMB</option>
              <option value="CB">CB</option>
            </select>

            <input
              placeholder="Lama Pidana"
              value={form.lamaPidana}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, lamaPidana: e.target.value }))
              }
              className="h-10 rounded-md border border-input bg-background px-3 text-sm"
            />

            <input
              type="date"
              value={form.ekspirasiAkhir}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  ekspirasiAkhir: e.target.value,
                }))
              }
              className="h-10 rounded-md border border-input bg-background px-3 text-sm"
            />

            <input
              placeholder="Kelurahan"
              value={form.kelurahan}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, kelurahan: e.target.value }))
              }
              className="h-10 rounded-md border border-input bg-background px-3 text-sm"
            />

            <input
              placeholder="Kecamatan"
              value={form.kecamatan}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, kecamatan: e.target.value }))
              }
              className="h-10 rounded-md border border-input bg-background px-3 text-sm"
            />

            <input
              placeholder="Kabupaten"
              value={form.kabupaten}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, kabupaten: e.target.value }))
              }
              className="h-10 rounded-md border border-input bg-background px-3 text-sm"
            />

            <textarea
              placeholder="Keterangan"
              value={form.keterangan}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, keterangan: e.target.value }))
              }
              rows={3}
              className="md:col-span-2 min-h-[72px] rounded-md border border-input bg-background px-3 py-2 text-sm"
            />
          </div>

          <div className="flex gap-2">
            {editing ? (
              <ConfirmActionDialog
                title="Konfirmasi Simpan"
                description="Apakah Anda yakin ingin menyimpan perubahan data klien ini?"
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
              className="bg-muted text-foreground px-4 py-2 rounded-lg text-sm font-medium"
            >
              Batal
            </button>
          </div>
        </div>
      )}

      <div className="bg-card rounded-xl shadow-sm border border-border overflow-hidden">
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[1100px] text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left p-4 font-medium text-muted-foreground">
                  NO
                </th>
                <th className="text-left p-4 font-medium text-muted-foreground">
                  NAMA
                </th>
                <th className="text-left p-4 font-medium text-muted-foreground">
                  JENIS KELAMIN
                </th>
                <th className="text-left p-4 font-medium text-muted-foreground">
                  KATEGORI KLIEN
                </th>
                <th className="text-left p-4 font-medium text-muted-foreground">
                  TINDAK PIDANA
                </th>
                <th className="text-left p-4 font-medium text-muted-foreground">
                  PROGRAM
                </th>
                <th className="text-left p-4 font-medium text-muted-foreground">
                  LAMA PIDANA
                </th>
                <th className="text-left p-4 font-medium text-muted-foreground">
                  EKSPIRASI AKHIR
                </th>
                <th className="text-left p-4 font-medium text-muted-foreground">
                  KELURAHAN
                </th>
                <th className="text-left p-4 font-medium text-muted-foreground">
                  KECAMATAN
                </th>
                <th className="text-left p-4 font-medium text-muted-foreground">
                  KABUPATEN
                </th>
                <th className="text-left p-4 font-medium text-muted-foreground">
                  KETERANGAN
                </th>
                <th className="text-right p-4 font-medium text-muted-foreground">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.length > 0 ? (
                paginatedData.map((k, index) => {
                  const rowNumber = startIndex + index + 1;
                  return (
                    <tr
                      key={k.id}
                      className="border-b border-border hover:bg-muted/30"
                    >
                      <td className="p-4 font-medium text-foreground">
                        {rowNumber}
                      </td>
                      <td className="p-4 font-medium text-foreground">{k.nama}</td>
                      <td className="p-4 text-muted-foreground">
                        {displayValue(k.jenisKelamin)}
                      </td>
                      <td className="p-4">
                        <span
                          className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                            k.type === "BKD"
                              ? "bg-navy/10 text-navy"
                              : "bg-gold/20 text-gold"
                          }`}
                        >
                          {k.type}
                        </span>
                      </td>
                      <td className="p-4 text-muted-foreground">
                        {displayValue(k.tindakPidana)}
                      </td>
                      <td className="p-4 text-muted-foreground">
                        {displayValue(k.program)}
                      </td>
                      <td className="p-4 text-muted-foreground">
                        {displayValue(k.lamaPidana)}
                      </td>
                      <td className="p-4 text-muted-foreground">
                        {formatDateToDmy(k.ekspirasiAkhir) || "-"}
                      </td>
                      <td className="p-4 text-muted-foreground">
                        {displayValue(k.kelurahan)}
                      </td>
                      <td className="p-4 text-muted-foreground">
                        {displayValue(k.kecamatan)}
                      </td>
                      <td className="p-4 text-muted-foreground">
                        {displayValue(k.kabupaten)}
                      </td>
                      <td className="p-4 text-muted-foreground">
                        {displayValue(k.keterangan)}
                      </td>
                      <td className="p-4 text-right">
                        <button
                          onClick={() => handleEdit(k)}
                          className="p-1.5 rounded hover:bg-navy/10 text-navy mr-1"
                        >
                          <Edit size={16} />
                        </button>
                        <ConfirmActionDialog
                          title="Konfirmasi Hapus"
                          description="Apakah Anda yakin ingin menghapus data klien ini?"
                          onConfirm={() => handleDelete(k.id)}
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
                  );
                })
              ) : (
                <tr>
                  <td
                    colSpan={13}
                    className="p-6 text-center text-sm text-muted-foreground"
                  >
                    Data klien tidak ditemukan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Controls */}
        <div className="p-4 border-t border-border bg-muted/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-muted-foreground">
            Menampilkan{" "}
            <span className="font-medium">
              {totalItems === 0 ? 0 : isShowAll ? 1 : startIndex + 1}
            </span>{" "}
            sampai{" "}
            <span className="font-medium">
              {isShowAll
                ? totalItems
                : Math.min(startIndex + itemsPerPage, totalItems)}
            </span>{" "}
            dari <span className="font-medium">{totalItems}</span> data
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <label className="text-xs text-muted-foreground font-medium whitespace-nowrap">
                Tampilkan:
              </label>
              <select
                value={itemsPerPage}
                onChange={(e) => {
                  setItemsPerPage(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="h-8 rounded-md border border-input bg-background px-2 text-[11px] font-medium"
              >
                <option value={10}>10 Baris</option>
                <option value={25}>25 Baris</option>
                <option value={50}>50 Baris</option>
                <option value={-1}>Semua</option>
              </select>
            </div>

            {!isShowAll && totalPages > 1 && (
              <div className="flex items-center gap-1">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="px-2 py-1 text-xs font-medium rounded border border-border bg-background hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Prev
                </button>
                <div className="px-3 text-xs font-bold text-navy">
                  {currentPage} / {totalPages}
                </div>
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="px-2 py-1 text-xs font-medium rounded border border-border bg-background hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default KlienPage;
