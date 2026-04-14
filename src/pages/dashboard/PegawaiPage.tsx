import { useState, useEffect } from "react";
import { Pegawai } from "@/lib/types";
import { Plus, Edit, Trash2, User, Download, Search, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiClient as axios } from "@/lib/api";
import ConfirmActionDialog from "@/components/dashboard/ConfirmActionDialog";
import { Input } from "@/components/ui/input";

const PegawaiPage = () => {
  const [data, setData] = useState<
    (Pegawai & { zipFileName?: string; zipFileUrl?: string })[]
  >([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [editing, setEditing] = useState<
    (Pegawai & { zipFileName?: string; zipFileUrl?: string }) | null
  >(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    nama: "",
    nip: "",
    jabatan: "",
    kategori: "Pejabat Struktural" as Pegawai["kategori"],
    foto: null as File | null,
    zip: null as File | null,
  });
  const { toast } = useToast();

  const API_URL = "/api/pegawai";

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const fetchData = async () => {
    try {
      const res = await axios.get(API_URL);
      const list = res.data.map((item: any) => ({
        ...item,
        zipFileName: item.zip_file_name,
        zipFileUrl: item.zip_file_path
          ? `${API_URL}/download/${item.id}`
          : null,
        foto: item.foto ? `/${item.foto}` : undefined,
      }));
      setData(list);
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

  const resetForm = () => {
    setForm({
      nama: "",
      nip: "",
      jabatan: "",
      kategori: "Pejabat Struktural",
      foto: null,
      zip: null,
    });
    setEditing(null);
    setShowForm(false);
  };

  const handleSave = async () => {
    if (!form.nama || !form.jabatan) {
      toast({
        title: "Error",
        description: "Semua field wajib diisi",
        variant: "destructive",
      });
      return;
    }

    try {
      const formData = new FormData();
      formData.append("nama", form.nama);
      formData.append("nip", form.nip);
      formData.append("jabatan", form.jabatan);
      formData.append("kategori", form.kategori);
      if (form.foto) {
        formData.append("foto", form.foto);
      }
      if (form.zip) {
        formData.append("zip", form.zip);
      }

      if (editing) {
        await axios.put(`${API_URL}/${editing.id}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast({ title: "Berhasil", description: "Pegawai diperbarui" });
      } else {
        await axios.post(API_URL, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast({ title: "Berhasil", description: "Pegawai ditambahkan" });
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

  const handleDelete = async (id: string | number) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      toast({ title: "Dihapus", description: "Pegawai berhasil dihapus" });
      fetchData();
    } catch (err: any) {
      toast({
        title: "Error",
        description: err.message,
        variant: "destructive",
      });
    }
  };

  const handleEdit = (
    p: Pegawai & { zipFileName?: string; zipFileUrl?: string },
  ) => {
    setEditing(p);
    setForm({
      nama: p.nama,
      nip: p.nip || "",
      jabatan: p.jabatan,
      kategori: p.kategori,
      foto: null,
      zip: null,
    });
    setShowForm(true);
  };

  const downloadZip = async (id: string | number, fileName: string) => {
    try {
      const response = await axios.get(`${API_URL}/download/${id}`, {
        responseType: "blob",
      });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", fileName || "arsip.zip");
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Gagal mendownload arsip: " + error.message,
        variant: "destructive",
      });
    }
  };

  // Pagination Logic
  const normalizedSearch = searchQuery.trim().toLowerCase();
  const filteredData = data.filter((item) =>
    item.nama.toLowerCase().includes(normalizedSearch),
  );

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

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">Kelola Pegawai</h1>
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
      <div className="rounded-2xl border border-border bg-gradient-to-r from-background to-muted/30 p-4 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-foreground">
              Pencarian Pegawai
            </p>
            <p className="text-xs text-muted-foreground">
              Temukan data lebih cepat berdasarkan nama pegawai.
            </p>
          </div>
          <div className="flex w-full items-center gap-2 rounded-xl border border-border bg-background px-3 shadow-sm sm:max-w-md">
            <Search size={16} className="text-muted-foreground" />
            <Input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama pegawai..."
              className="border-0 bg-transparent px-0 shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="rounded-full p-1 text-muted-foreground transition hover:bg-muted hover:text-foreground"
                aria-label="Hapus pencarian pegawai"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Menampilkan <span className="font-semibold text-foreground">{totalItems}</span>{" "}
          pegawai{searchQuery ? ` untuk "${searchQuery}"` : ""}.
        </p>
      </div>
      {showForm && (
        <div className="bg-card rounded-xl p-6 shadow-sm border border-border space-y-4">
          <h3 className="font-bold text-foreground">
            {editing ? "Edit Pegawai" : "Tambah Pegawai"}
          </h3>
          <input
            placeholder="Nama"
            value={form.nama}
            onChange={(e) => setForm({ ...form, nama: e.target.value })}
            className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
          />
          <input
            placeholder="NIP"
            value={form.nip}
            onChange={(e) => setForm({ ...form, nip: e.target.value })}
            className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
          />
          <input
            placeholder="Jabatan"
            value={form.jabatan}
            onChange={(e) => setForm({ ...form, jabatan: e.target.value })}
            className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
          />
          <select
            value={form.kategori}
            onChange={(e) =>
              setForm({
                ...form,
                kategori: e.target.value as Pegawai["kategori"],
              })
            }
            className="h-10 rounded-md border border-input bg-background px-3 text-sm"
          >
            <option value="Pejabat Struktural">Pejabat Struktural</option>
            <option value="Fungsional Umum">Fungsional Umum</option>
            <option value="Pembimbing Kemasyarakatan">
              Pembimbing Kemasyarakatan
            </option>
          </select>
          <div>
            <label className="text-xs text-muted-foreground">
              Upload Foto (opsional)
            </label>
            <input
              accept="image/*"
              type="file"
              onChange={(e) =>
                setForm({ ...form, foto: e.target.files?.[0] || null })
              }
              className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
            />
            {form.foto && (
              <p className="text-xs mt-1 text-muted-foreground">
                Pilih foto: {form.foto.name}
              </p>
            )}
            {editing && !form.foto && editing.foto && (
              <div className="mt-2">
                <p className="text-xs text-muted-foreground">Foto sekarang:</p>
                <img
                  src={editing.foto}
                  alt="current"
                  className="w-16 h-16 rounded-full object-cover"
                />
              </div>
            )}
            <div className="mt-2">
              <label className="text-xs text-muted-foreground">
                Upload ZIP (SK, Surat Kenaikan Pangkat & Data Pribadi)
              </label>
              <input
                accept=".zip,application/zip"
                type="file"
                onChange={(e) =>
                  setForm({ ...form, zip: e.target.files?.[0] || null })
                }
                className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
              />
              {form.zip && (
                <p className="text-xs mt-1 text-muted-foreground">
                  Pilih: {form.zip.name}
                </p>
              )}
              {editing && !form.zip && editing.zipFileName && (
                <p className="text-xs mt-1 text-muted-foreground">
                  ZIP sekarang: {editing.zipFileName}
                </p>
              )}
            </div>
          </div>
          <div className="flex gap-2">
            {editing ? (
              <ConfirmActionDialog
                title="Konfirmasi Simpan"
                description="Apakah Anda yakin ingin menyimpan perubahan data pegawai ini?"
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
              className="bg-muted text-foreground px-4 py-2 rounded-lg text-sm font-medium hover:bg-muted/80"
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
                  No
                </th>
                <th className="text-left p-4 font-medium text-muted-foreground">
                  Foto
                </th>
              <th className="text-left p-4 font-medium text-muted-foreground">
                Nama
              </th>
              <th className="text-left p-4 font-medium text-muted-foreground">
                NIP
              </th>
              <th className="text-left p-4 font-medium text-muted-foreground">
                Jabatan
              </th>
              <th className="text-left p-4 font-medium text-muted-foreground">
                Kategori
              </th>
              <th className="text-left p-4 font-medium text-muted-foreground">
                Arsip
              </th>
              <th className="text-right p-4 font-medium text-muted-foreground">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.length > 0 ? (
              paginatedData.map((p, index) => (
                <tr
                  key={p.id}
                  className="border-b border-border hover:bg-muted/30"
                >
                  <td className="p-4 font-medium text-foreground">
                    {startIndex + index + 1}
                  </td>
                  <td className="p-4">
                    <div className="w-10 h-10 rounded-full bg-navy/10 flex items-center justify-center overflow-hidden">
                      {p.foto ? (
                        <img
                          src={p.foto}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <User size={18} className="text-navy/50" />
                      )}
                    </div>
                  </td>
                  <td className="p-4 font-medium text-foreground">{p.nama}</td>
                  <td className="p-4 text-muted-foreground">
                    {p.nip || "-"}
                  </td>
                  <td className="p-4 text-muted-foreground">{p.jabatan}</td>
                  <td className="p-4">
                    <span className="px-2 py-1 rounded-full bg-navy/10 text-navy text-[10px] font-bold uppercase tracking-wider">
                      {p.kategori}
                    </span>
                  </td>
                  <td className="p-4 text-muted-foreground text-center">
                    {p.zipFileUrl || (p as any).zip_file_path ? (
                      <button
                        onClick={() =>
                          downloadZip(
                            p.id,
                            p.zipFileName ||
                              (p as any).zip_file_name ||
                              "arsip.zip",
                          )
                        }
                        className="inline-flex items-center justify-center p-2 rounded-full hover:bg-navy/10 text-navy transition-colors"
                        title="Download Arsip (ZIP)"
                      >
                        <Download size={18} />
                      </button>
                    ) : (
                      <span className="text-xs text-muted-foreground/40 italic">
                        -
                      </span>
                    )}
                  </td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => handleEdit(p)}
                      className="p-1.5 rounded hover:bg-navy/10 text-navy mr-1"
                    >
                      <Edit size={16} />
                    </button>
                    <ConfirmActionDialog
                      title="Konfirmasi Hapus"
                      description="Apakah Anda yakin ingin menghapus data pegawai ini?"
                      onConfirm={() => handleDelete(p.id)}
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
              ))
            ) : (
              <tr>
                <td
                  colSpan={8}
                  className="p-6 text-center text-sm text-muted-foreground"
                >
                  Data pegawai tidak ditemukan.
                </td>
              </tr>
            )}
          </tbody>
        </table>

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

export default PegawaiPage;
