import { useState, useEffect, useMemo } from "react";
import { Plus, Trash2, FileText, Edit, Download } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

import { apiClient as axios } from "@/lib/api";
import { formatDateToDmy } from "@/lib/date";
import ConfirmActionDialog from "@/components/dashboard/ConfirmActionDialog";

interface BukuSurat {
  id: number;
  kode: string;
  nama: string;
}

interface KodeTipe {
  id: number;
  buku_kode: string;
  kode: string;
  nama: string;
}

interface SuratKeluar {
  id: string;
  tanggal: string;
  bukuId: number;
  kodeTipe: string;
  nomorUrut: string;
  alamatTujuan: string;
  perihal: string;
  nomorSurat: string;
  fileName?: string;
  fileUrl?: string;
}

const API_BUKU = "/api/bukusurat";
const API_KODE = "/api/tipe-surat";
const API_SURAT = "/api/surat-keluar";

const SuratKeluarPage = () => {
  const [data, setData] = useState<SuratKeluar[]>([]);
  const [bukuList, setBukuList] = useState<BukuSurat[]>([]);
  const [kodeTipeList, setKodeTipeList] = useState<KodeTipe[]>([]);
  const [bukuFilter, setBukuFilter] = useState<string>("all");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<SuratKeluar | null>(null);
  const [loadingNextNomor, setLoadingNextNomor] = useState(false);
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

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const fetchData = async () => {
    try {
      const [resBuku, resKode, resSurat] = await Promise.all([
        axios.get(API_BUKU),
        axios.get(API_KODE),
        axios.get(API_SURAT),
      ]);

      setBukuList(Array.isArray(resBuku.data) ? resBuku.data : []);
      setKodeTipeList(Array.isArray(resKode.data) ? resKode.data : []);
      setData(Array.isArray(resSurat.data) ? resSurat.data : []);
    } catch (error) {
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

  useEffect(() => {
    setCurrentPage(1);
  }, [bukuFilter]);

  const selectedBuku = bukuList.find((b) => b.id === Number(form.bukuId));
  const filteredKodeTipe = kodeTipeList.filter(
    (k) => k.buku_kode === selectedBuku?.kode,
  );

  const fetchNextNomorUrut = async (bukuIdParam?: string) => {
    const selectedBukuId = bukuIdParam || form.bukuId;
    if (!selectedBukuId) return;
    try {
      setLoadingNextNomor(true);
      const res = await axios.get(`${API_SURAT}/next-number`, {
        params: { bukuId: selectedBukuId },
      });
      const nextNomor = String(res.data?.nomorUrut || "").padStart(4, "0");
      setForm((prev) => ({
        ...prev,
        nomorUrut: nextNomor || prev.nomorUrut,
      }));
    } catch (error) {
      toast({
        title: "Error",
        description: "Gagal generate nomor otomatis",
        variant: "destructive",
      });
    } finally {
      setLoadingNextNomor(false);
    }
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

  const handleSave = async () => {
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
    const formData = new FormData();
    const dateStr = form.tanggal ? form.tanggal.split("T")[0] : "";
    formData.append("tanggal", dateStr);
    formData.append("bukuId", form.bukuId);
    formData.append("kodeTipe", form.kodeTipe);
    formData.append("nomorUrut", form.nomorUrut);
    formData.append("nomorSurat", nomor);
    formData.append("alamatTujuan", form.alamatTujuan);
    formData.append("perihal", form.perihal);
    if (form.file) formData.append("file", form.file);

    try {
      if (!editing) {
        await axios.post(API_SURAT, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast({ title: "Berhasil", description: "Surat keluar ditambahkan" });
      } else {
        await axios.put(`${API_SURAT}/${editing.id}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast({ title: "Berhasil", description: "Surat keluar diperbarui" });
      }
      resetForm();
      fetchData();
    } catch (error) {
      toast({
        title: "Error",
        description: "Gagal menyimpan data",
        variant: "destructive",
      });
    }
  };

  const handleEdit = (s: SuratKeluar) => {
    setEditing(s);
    setForm({
      tanggal: s.tanggal ? s.tanggal.split("T")[0] : "",
      bukuId: String(s.bukuId),
      kodeTipe: s.kodeTipe,
      nomorUrut: s.nomorUrut,
      alamatTujuan: s.alamatTujuan,
      perihal: s.perihal,
      file: null,
    });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    try {
      await axios.delete(`${API_SURAT}/${id}`);
      toast({ title: "Dihapus" });
      fetchData();
    } catch (error) {
      toast({
        title: "Error",
        description: "Gagal menghapus",
        variant: "destructive",
      });
    }
  };

  const downloadPDF = async (id: string, fileName: string) => {
    try {
      const response = await axios.get(`${API_SURAT}/download/${id}`, {
        responseType: "blob",
      });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", fileName || "surat.pdf");
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      toast({
        title: "Error",
        description: "Gagal mendownload file",
        variant: "destructive",
      });
    }
  };

  const filteredData = useMemo(() => {
    if (bukuFilter === "all") return data;
    const selected = bukuList.find((b) => String(b.id) === String(bukuFilter));
    if (!selected) return data;
    return data.filter((s) => {
      if (s.bukuId == null) return false;
      const suratBuku = String(s.bukuId).trim().toUpperCase();
      const selectedId = String(selected.id).trim().toUpperCase();
      const selectedKode = String(selected.kode).trim().toUpperCase();
      return suratBuku === selectedId || suratBuku === selectedKode;
    });
  }, [bukuFilter, data, bukuList]);

  // Pagination Logic
  const totalItems = filteredData.length;
  const isShowAll = itemsPerPage === -1;
  const totalPages = isShowAll ? 1 : Math.ceil(totalItems / itemsPerPage);

  const startIndex = isShowAll ? 0 : (currentPage - 1) * itemsPerPage;
  const paginatedData = isShowAll
    ? filteredData
    : filteredData.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <FileText size={24} /> Surat Keluar
        </h1>
        <button
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
          className="bg-navy text-white px-4 py-2 rounded-lg flex items-center gap-2"
        >
          <Plus size={16} /> Tambah
        </button>
      </div>

      {/* Filter / Sort */}
      <div className="w-56 mb-4">
        <label className="text-xs text-muted-foreground">Filter Buku</label>
        <select
          value={bukuFilter}
          onChange={(e) => setBukuFilter(e.target.value)}
          className="w-full h-10 rounded-md border px-3 text-sm"
        >
          <option value="all">Semua Buku</option>
          {bukuList.map((b) => (
            <option key={b.id} value={String(b.id)}>
              {b.kode} - {b.nama}
            </option>
          ))}
        </select>
      </div>

      {showForm && (
        <div className="bg-card rounded-xl p-6 shadow-sm border space-y-4">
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
                className="w-full h-10 rounded-md border px-3 text-sm"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground">
                Buku Surat
              </label>
              <select
                value={form.bukuId}
                onChange={(e) => {
                  const selectedId = e.target.value;
                  setForm({
                    ...form,
                    bukuId: selectedId,
                    kodeTipe: "",
                    nomorUrut: "",
                  });
                }}
                className="w-full h-10 rounded-md border px-3 text-sm"
              >
                <option value="">Pilih Buku</option>
                {bukuList.map((b) => (
                  <option key={b.id} value={String(b.id)}>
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
                className="w-full h-10 rounded-md border px-3 text-sm"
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
              <div className="relative">
                <input
                  value={form.nomorUrut}
                  onChange={(e) =>
                    setForm({ ...form, nomorUrut: e.target.value })
                  }
                  className="w-full h-10 rounded-md border px-3 pr-16 text-sm"
                  placeholder="Klik Auto atau isi manual"
                />
                <button
                  type="button"
                  onClick={() => fetchNextNomorUrut()}
                  disabled={!form.bukuId || loadingNextNomor}
                  className="absolute right-1 top-1/2 -translate-y-1/2 h-8 px-3 rounded-md bg-navy text-white text-xs disabled:opacity-50"
                >
                  {loadingNextNomor ? "..." : "Auto"}
                </button>
              </div>
            </div>
            <div>
              <label className="text-xs text-muted-foreground">
                Upload PDF (Opsional)
              </label>
              <input
                accept="application/pdf"
                type="file"
                onChange={(e) =>
                  setForm({ ...form, file: e.target.files?.[0] || null })
                }
                className="w-full h-10 rounded-md border px-3 text-sm"
              />
              {form.file && (
                <p className="text-xs mt-1">Pilih: {form.file.name}</p>
              )}
              {editing && !form.file && editing.fileName && (
                <p className="text-xs mt-1">
                  File sekarang: {editing.fileName}
                </p>
              )}
            </div>
          </div>

          {generateNomorSurat() && (
            <p className="text-sm bg-muted p-3 rounded-lg">
              Nomor: <strong>{generateNomorSurat()}</strong>
            </p>
          )}

          <input
            placeholder="Alamat tujuan"
            value={form.alamatTujuan}
            onChange={(e) => setForm({ ...form, alamatTujuan: e.target.value })}
            className="w-full h-10 rounded-md border px-3 text-sm"
          />
          <input
            placeholder="Perihal"
            value={form.perihal}
            onChange={(e) => setForm({ ...form, perihal: e.target.value })}
            className="w-full h-10 rounded-md border px-3 text-sm"
          />

          <div className="flex gap-2">
            {editing ? (
              <ConfirmActionDialog
                title="Konfirmasi Simpan"
                description="Apakah Anda yakin ingin menyimpan perubahan surat keluar ini?"
                onConfirm={handleSave}
                trigger={
                  <button
                    type="button"
                    className="bg-navy text-white px-4 py-2 rounded-lg"
                  >
                    Simpan
                  </button>
                }
              />
            ) : (
              <button
                onClick={handleSave}
                className="bg-navy text-white px-4 py-2 rounded-lg"
              >
                Simpan
              </button>
            )}
            <button
              onClick={resetForm}
              className="bg-muted text-foreground px-4 py-2 rounded-lg"
            >
              Batal
            </button>
          </div>
        </div>
      )}

      <div className="bg-card rounded-xl shadow-sm border overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/50">
                <th className="text-left p-4 font-medium text-muted-foreground">
                  No
                </th>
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
            {paginatedData.map((s, index) => (
              <tr
                key={s.id}
                className="border-b border-border hover:bg-muted/30"
              >
                <td className="p-4 font-medium text-foreground">
                  {startIndex + index + 1}
                </td>
                <td className="p-4 font-mono text-xs font-medium">
                  {s.nomorSurat}
                </td>
                <td className="p-4 text-muted-foreground">
                  {formatDateToDmy(s.tanggal) || "-"}
                </td>
                <td className="p-4 text-muted-foreground">{s.alamatTujuan}</td>
                <td className="p-4 text-muted-foreground">{s.perihal}</td>
                <td className="p-4 text-muted-foreground text-center">
                  {s.fileName ||
                  (s as any).file_name ||
                  (s as any).file_path ? (
                    <button
                      onClick={() =>
                        downloadPDF(
                          s.id,
                          s.fileName || (s as any).file_name || "surat.pdf",
                        )
                      }
                      className="text-navy hover:text-navy-light transition-colors inline-flex items-center justify-center p-2 rounded-full hover:bg-navy/5"
                      title={
                        s.fileName || (s as any).file_name || "Download PDF"
                      }
                    >
                      <Download size={18} />
                    </button>
                  ) : (
                    <span className="text-xs text-muted-foreground/40 italic">
                      Tidak ada file
                    </span>
                  )}
                </td>
                <td className="p-4 text-right">
                  <button
                    onClick={() => handleEdit(s)}
                    className="p-1.5 rounded hover:bg-navy/10 mr-1 text-navy"
                  >
                    <Edit size={16} />
                  </button>
                  <ConfirmActionDialog
                    title="Konfirmasi Hapus"
                    description="Apakah Anda yakin ingin menghapus surat keluar ini?"
                    onConfirm={() => handleDelete(s.id)}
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
            ))}
          </tbody>
        </table>

        {/* Pagination Controls */}
        <div className="p-4 border-t border-border bg-muted/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-muted-foreground">
            Menampilkan{" "}
            <span className="font-medium">
              {isShowAll ? 1 : startIndex + 1}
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

export default SuratKeluarPage;
