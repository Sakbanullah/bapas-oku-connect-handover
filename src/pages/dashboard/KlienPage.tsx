import { useCallback, useEffect, useState, type ReactNode } from "react";
import { Klien } from "@/lib/types";
import {
  Plus,
  Edit,
  Trash2,
  Search,
  X,
  User,
  MapPin,
  FileText,
  Scale,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiClient as axios } from "@/lib/api";
import { formatDateToDmy } from "@/lib/date";
import ConfirmActionDialog from "@/components/dashboard/ConfirmActionDialog";
import ImageLightbox from "@/components/dashboard/ImageLightbox";
import { Input } from "@/components/ui/input";

type KlienForm = {
  nama: string;
  email: string;
  tanggalDiterima: string;
  residivis: string;
  tempatLahir: string;
  tanggalLahir: string;
  pendidikan: string;
  pekerjaanSemula: string;
  jenisKelamin: string;
  type: Klien["type"];
  agama: string;
  kelurahan: string;
  kecamatan: string;
  kabupaten: string;
  nomorHpKlien: string;
  namaAyah: string;
  nomorHpPenjamin: string;
  nomorRegister: string;
  nomorSk: string;
  tanggalSk: string;
  uptAsal: string;
  masaPembimbingan: string;
  tanggalPembimbinganAwal: string;
  tanggalPembimbinganLanjutan: string;
  tanggalPembimbinganAkhir: string;
  perkara: string;
  masaPidana: string;
  tanggalDitahan: string;
  duaPerTigaMp: string;
  ekspirasi: string;
  jenisLaporan: string;
  namaPk: string;
  keteranganLain: string;
};

type TableColumn = {
  key: keyof Klien;
  label: string;
  type?: "date" | "datetime" | "image" | "badge" | "text";
};

type PegawaiItem = {
  id: number;
  nama: string;
  jabatan: string;
  kategori: string;
};

type KlienApiResponse = {
  id: number | string;
  nama?: string | null;
  jenis_kelamin?: string | null;
  type?: "BKD" | "BKA" | null;
  source_registrasi_id?: number | null;
  accepted_by?: string | null;
  accepted_at?: string | null;
  email?: string | null;
  tanggal_diterima?: string | null;
  residivis?: string | null;
  tempat_lahir?: string | null;
  tanggal_lahir?: string | null;
  pendidikan?: string | null;
  pekerjaan_semula?: string | null;
  agama?: string | null;
  nomor_hp_klien?: string | null;
  nama_ayah?: string | null;
  nomor_hp_penjamin?: string | null;
  nomor_register?: string | null;
  nomor_sk?: string | null;
  tanggal_sk?: string | null;
  upt_asal?: string | null;
  masa_pembimbingan?: string | null;
  tanggal_pembimbingan_awal?: string | null;
  tanggal_pembimbingan_lanjutan?: string | null;
  tanggal_pembimbingan_akhir?: string | null;
  perkara?: string | null;
  masa_pidana?: string | null;
  tanggal_ditahan?: string | null;
  dua_per_tiga_mp?: string | null;
  ekspirasi?: string | null;
  jenis_laporan?: string | null;
  nama_pk?: string | null;
  foto_tampak_depan?: string | null;
  foto_tampak_kanan?: string | null;
  foto_tampak_kiri?: string | null;
  foto_ciri_khusus?: string | null;
  foto_cacat_tubuh?: string | null;
  keterangan_lain?: string | null;
  tindak_pidana?: string | null;
  program?: string | null;
  lama_pidana?: string | null;
  ekspirasi_akhir?: string | null;
  kelurahan?: string | null;
  kecamatan?: string | null;
  kabupaten?: string | null;
  keterangan?: string | null;
};

const TABLE_COLUMNS: TableColumn[] = [
  { key: "nama", label: "Nama Lengkap" },
  { key: "type", label: "Kategori Klien", type: "badge" },
  { key: "email", label: "Email" },
  { key: "tanggalDiterima", label: "Tanggal Diterima", type: "date" },
  { key: "residivis", label: "Residivis" },
  { key: "tempatLahir", label: "Tempat Lahir" },
  { key: "tanggalLahir", label: "Tanggal Lahir", type: "date" },
  { key: "pendidikan", label: "Pendidikan" },
  { key: "pekerjaanSemula", label: "Pekerjaan Semula" },
  { key: "jenisKelamin", label: "Jenis Kelamin" },
  { key: "agama", label: "Agama" },
  { key: "kelurahan", label: "Kelurahan" },
  { key: "kecamatan", label: "Kecamatan" },
  { key: "kabupaten", label: "Kabupaten" },
  { key: "nomorHpKlien", label: "Nomor HP Klien" },
  { key: "namaAyah", label: "Nama Ayah" },
  { key: "nomorHpPenjamin", label: "Nomor HP Penjamin" },
  { key: "nomorRegister", label: "Nomor Register" },
  { key: "nomorSk", label: "Nomor SK" },
  { key: "tanggalSk", label: "Tanggal SK", type: "date" },
  { key: "uptAsal", label: "UPT Asal" },
  { key: "masaPembimbingan", label: "Masa Pembimbingan" },
  {
    key: "tanggalPembimbinganAwal",
    label: "Tanggal Pembimbingan Awal",
    type: "date",
  },
  {
    key: "tanggalPembimbinganLanjutan",
    label: "Tanggal Pembimbingan Lanjutan",
    type: "date",
  },
  {
    key: "tanggalPembimbinganAkhir",
    label: "Tanggal Pembimbingan Akhir",
    type: "date",
  },
  { key: "perkara", label: "Perkara" },
  { key: "masaPidana", label: "Masa Pidana" },
  { key: "tanggalDitahan", label: "Tanggal Ditahan", type: "date" },
  { key: "duaPerTigaMp", label: "2/3 MP" },
  { key: "ekspirasi", label: "Ekspirasi", type: "date" },
  { key: "jenisLaporan", label: "Jenis Laporan" },
  { key: "namaPk", label: "Nama PK" },
  { key: "fotoTampakDepan", label: "Foto Depan", type: "image" },
  { key: "fotoTampakKanan", label: "Foto Kanan", type: "image" },
  { key: "fotoTampakKiri", label: "Foto Kiri", type: "image" },
  { key: "fotoCiriKhusus", label: "Foto Ciri Khusus", type: "image" },
  { key: "fotoCacatTubuh", label: "Foto Cacat Tubuh", type: "image" },
  { key: "keteranganLain", label: "Keterangan Lain" },
];

const createEmptyForm = (): KlienForm => ({
  nama: "",
  email: "",
  tanggalDiterima: "",
  residivis: "TIDAK",
  tempatLahir: "",
  tanggalLahir: "",
  pendidikan: "",
  pekerjaanSemula: "",
  jenisKelamin: "",
  type: "BKD",
  agama: "",
  kelurahan: "",
  kecamatan: "",
  kabupaten: "",
  nomorHpKlien: "",
  namaAyah: "",
  nomorHpPenjamin: "",
  nomorRegister: "",
  nomorSk: "",
  tanggalSk: "",
  uptAsal: "",
  masaPembimbingan: "",
  tanggalPembimbinganAwal: "",
  tanggalPembimbinganLanjutan: "",
  tanggalPembimbinganAkhir: "",
  perkara: "",
  masaPidana: "",
  tanggalDitahan: "",
  duaPerTigaMp: "",
  ekspirasi: "",
  jenisLaporan: "",
  namaPk: "",
  keteranganLain: "",
});

const fieldClass =
  "h-11 rounded-xl border border-border/80 bg-background/90 px-3.5 text-sm shadow-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/20 focus-visible:border-navy";
const textareaClass =
  "min-h-[110px] rounded-xl border border-border/80 bg-background/90 px-3.5 py-3 text-sm shadow-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/20 focus-visible:border-navy";

type FieldBlockProps = {
  label: string;
  children: ReactNode;
  className?: string;
};

const FieldBlock = ({ label, children, className = "" }: FieldBlockProps) => (
  <label className={`space-y-2.5 ${className}`}>
    <p className="text-sm font-semibold text-foreground">{label}</p>
    {children}
  </label>
);

const formatDateValue = (value?: string | null) =>
  value ? value.split("T")[0] : "";

const formatDateTimeValue = (value?: string | null) => {
  if (!value) return "-";

  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return value;
  }

  return parsed.toLocaleString("id-ID");
};

const formatEnumText = (value?: string | null) =>
  value ? value.replace(/_/g, " ") : "";

const formatJenisKelamin = (value?: string | null) => {
  if (!value) return "";
  if (value === "L") return "Laki-laki";
  if (value === "P") return "Perempuan";

  return formatEnumText(value);
};

const getErrorMessage = (error: unknown) =>
  error instanceof Error ? error.message : "Terjadi kesalahan";

const normalizeKlien = (item: KlienApiResponse): Klien => ({
  id: String(item.id),
  nama: item.nama ?? "",
  jenisKelamin: item.jenis_kelamin ?? "",
  type: item.type ?? "BKD",
  sourceRegistrasiId: item.source_registrasi_id ?? null,
  acceptedBy: item.accepted_by ?? null,
  acceptedAt: item.accepted_at ?? null,
  email: item.email ?? "",
  tanggalDiterima: formatDateValue(item.tanggal_diterima),
  residivis: item.residivis ?? "",
  tempatLahir: item.tempat_lahir ?? "",
  tanggalLahir: formatDateValue(item.tanggal_lahir),
  pendidikan: item.pendidikan ?? "",
  pekerjaanSemula: item.pekerjaan_semula ?? "",
  agama: item.agama ?? "",
  nomorHpKlien: item.nomor_hp_klien ?? "",
  namaAyah: item.nama_ayah ?? "",
  nomorHpPenjamin: item.nomor_hp_penjamin ?? "",
  nomorRegister: item.nomor_register ?? "",
  nomorSk: item.nomor_sk ?? "",
  tanggalSk: formatDateValue(item.tanggal_sk),
  uptAsal: item.upt_asal ?? "",
  masaPembimbingan: item.masa_pembimbingan ?? "",
  tanggalPembimbinganAwal: formatDateValue(item.tanggal_pembimbingan_awal),
  tanggalPembimbinganLanjutan: formatDateValue(item.tanggal_pembimbingan_lanjutan),
  tanggalPembimbinganAkhir: formatDateValue(item.tanggal_pembimbingan_akhir),
  perkara: item.perkara ?? item.tindak_pidana ?? "",
  masaPidana: item.masa_pidana ?? item.lama_pidana ?? "",
  tanggalDitahan: formatDateValue(item.tanggal_ditahan),
  duaPerTigaMp: item.dua_per_tiga_mp ?? "",
  ekspirasi: formatDateValue(item.ekspirasi ?? item.ekspirasi_akhir),
  jenisLaporan: item.jenis_laporan ?? item.program ?? "",
  namaPk: item.nama_pk ?? "",
  fotoTampakDepan: item.foto_tampak_depan ?? null,
  fotoTampakKanan: item.foto_tampak_kanan ?? null,
  fotoTampakKiri: item.foto_tampak_kiri ?? null,
  fotoCiriKhusus: item.foto_ciri_khusus ?? null,
  fotoCacatTubuh: item.foto_cacat_tubuh ?? null,
  keteranganLain: item.keterangan_lain ?? item.keterangan ?? "",
  tindakPidana: item.tindak_pidana ?? item.perkara ?? "",
  program: item.program ?? item.jenis_laporan ?? "",
  lamaPidana: item.lama_pidana ?? item.masa_pidana ?? "",
  ekspirasiAkhir: formatDateValue(item.ekspirasi_akhir ?? item.ekspirasi),
  kelurahan: item.kelurahan ?? "",
  kecamatan: item.kecamatan ?? "",
  kabupaten: item.kabupaten ?? "",
  keterangan: item.keterangan ?? item.keterangan_lain ?? "",
});

const KlienPage = () => {
  const [data, setData] = useState<Klien[]>([]);
  const [pkOptions, setPkOptions] = useState<PegawaiItem[]>([]);
  const [pkLoading, setPkLoading] = useState(false);
  const [pkError, setPkError] = useState<string | null>(null);
  const [filter, setFilter] = useState<"ALL" | "BKD" | "BKA">("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [editing, setEditing] = useState<Klien | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<KlienForm>(createEmptyForm());
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    alt: string;
  } | null>(null);
  const { toast } = useToast();

  const API_URL = "/api/klien";
  const baseUrl =
    (axios.defaults.baseURL || "http://localhost:5000").replace(/\/$/, "");

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const fetchData = useCallback(async () => {
    try {
      const res = await axios.get<KlienApiResponse[]>(API_URL);
      setData(res.data.map((item) => normalizeKlien(item)));
    } catch (err: unknown) {
      toast({
        title: "Error",
        description: getErrorMessage(err),
        variant: "destructive",
      });
    }
  }, [toast]);

  useEffect(() => {
    void fetchData();
  }, [fetchData]);

  useEffect(() => {
    let mounted = true;

    setPkLoading(true);
    setPkError(null);

    axios
      .get<PegawaiItem[]>("/api/pegawai")
      .then((response) => {
        if (!mounted) return;

        const filtered = response.data.filter((pegawai) =>
          pegawai.jabatan?.toLowerCase().includes("pk"),
        );
        setPkOptions(filtered);
      })
      .catch((error: unknown) => {
        if (!mounted) return;
        setPkError(getErrorMessage(error));
      })
      .finally(() => {
        if (!mounted) return;
        setPkLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [filter, searchQuery]);

  const normalizedSearch = searchQuery.trim().toLowerCase();
  const filtered = (
    filter === "ALL" ? data : data.filter((k) => k.type === filter)
  ).filter((k) => k.nama.toLowerCase().includes(normalizedSearch));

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
        tindakPidana: form.perkara || null,
        program: form.jenisLaporan || null,
        lamaPidana: form.masaPidana || null,
        ekspirasiAkhir: form.ekspirasi || null,
        keterangan: form.keteranganLain || null,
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
    } catch (err: unknown) {
      toast({
        title: "Error",
        description: getErrorMessage(err),
        variant: "destructive",
      });
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await axios.delete(`${API_URL}/${id}`);
      toast({
        title: "Dihapus",
        description: res.data?.message || "Klien berhasil dihapus",
      });
      fetchData();
    } catch (err: unknown) {
      toast({
        title: "Error",
        description: getErrorMessage(err),
        variant: "destructive",
      });
    }
  };

  const handleEdit = (k: Klien) => {
    setEditing(k);
    setForm({
      nama: k.nama,
      email: k.email || "",
      tanggalDiterima: k.tanggalDiterima || "",
      residivis: k.residivis || "TIDAK",
      tempatLahir: k.tempatLahir || "",
      tanggalLahir: k.tanggalLahir || "",
      pendidikan: k.pendidikan || "",
      pekerjaanSemula: k.pekerjaanSemula || "",
      jenisKelamin: k.jenisKelamin,
      type: k.type,
      agama: k.agama || "",
      kelurahan: k.kelurahan,
      kecamatan: k.kecamatan,
      kabupaten: k.kabupaten,
      nomorHpKlien: k.nomorHpKlien || "",
      namaAyah: k.namaAyah || "",
      nomorHpPenjamin: k.nomorHpPenjamin || "",
      nomorRegister: k.nomorRegister || "",
      nomorSk: k.nomorSk || "",
      tanggalSk: k.tanggalSk || "",
      uptAsal: k.uptAsal || "",
      masaPembimbingan: k.masaPembimbingan || "",
      tanggalPembimbinganAwal: k.tanggalPembimbinganAwal || "",
      tanggalPembimbinganLanjutan: k.tanggalPembimbinganLanjutan || "",
      tanggalPembimbinganAkhir: k.tanggalPembimbinganAkhir || "",
      perkara: k.perkara || k.tindakPidana || "",
      masaPidana: k.masaPidana || k.lamaPidana || "",
      tanggalDitahan: k.tanggalDitahan || "",
      duaPerTigaMp: k.duaPerTigaMp || "",
      ekspirasi: k.ekspirasi || k.ekspirasiAkhir || "",
      jenisLaporan: k.jenisLaporan || k.program || "",
      namaPk: k.namaPk || "",
      keteranganLain: k.keteranganLain || k.keterangan || "",
    });
    setShowForm(true);
  };

  const resetForm = () => {
    setForm(createEmptyForm());
    setEditing(null);
    setShowForm(false);
  };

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

  const renderCell = (item: Klien, column: TableColumn) => {
    const value = item[column.key];

    if (column.type === "badge") {
      return (
        <span
          className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
            item.type === "BKD"
              ? "bg-navy/10 text-navy"
              : "bg-gold/20 text-gold"
          }`}
        >
          {item.type}
        </span>
      );
    }

    if (column.type === "image") {
      if (!value) {
        return "-";
      }

      const src = `${baseUrl}/${String(value).replace(/\\/g, "/")}`;

      return (
        <button
          type="button"
          onClick={() =>
            setLightboxImage({
              src,
              alt: `${column.label} ${item.nama}`,
            })
          }
          className="block"
        >
          <figure className="h-20 w-20 overflow-hidden rounded-lg border border-border bg-background shadow-sm">
            <img
              src={src}
              alt={`${column.label} ${item.nama}`}
              className="h-full w-full object-cover transition duration-200 hover:scale-110"
            />
          </figure>
        </button>
      );
    }

    if (column.type === "date") {
      return formatDateToDmy(String(value || "")) || "-";
    }

    if (column.type === "datetime") {
      return formatDateTimeValue(String(value || ""));
    }

    if (column.key === "jenisKelamin") {
      return formatJenisKelamin(String(value || "")) || "-";
    }

    if (column.key === "agama" || column.key === "masaPembimbingan") {
      return formatEnumText(String(value || "")) || "-";
    }

    return String(value || "-");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold text-foreground">Kelola Klien</h1>
          <p className="text-sm text-muted-foreground">
            Semua data klien yang sudah di-ACC dari registrasi online kini tampil
            penuh di halaman ini.
          </p>
        </div>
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
          Menampilkan{" "}
          <span className="font-semibold text-foreground">{totalItems}</span>{" "}
          klien{searchQuery ? ` untuk "${searchQuery}"` : ""}.
        </p>
      </div>

      {showForm && (
        <div className="overflow-hidden rounded-[28px] border border-border bg-card shadow-sm">
          <div className="border-b border-border bg-[linear-gradient(135deg,hsl(var(--navy))/0.08,transparent_55%),linear-gradient(180deg,hsl(var(--background)),hsl(var(--muted))/0.35)] px-6 py-6">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="space-y-3">
                <div className="inline-flex items-center rounded-full border border-navy/20 bg-navy/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-navy">
                  Editor Klien
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-foreground">
                    {editing ? "Perbarui Profil Klien" : "Tambah Profil Klien"}
                  </h3>
                  <p className="max-w-3xl text-sm leading-6 text-muted-foreground">
                    Form ini dibagi per bagian agar data panjang tetap mudah dibaca
                    dan diisi dengan susunan yang lebih rapi.
                  </p>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-border/80 bg-background/85 px-4 py-3 shadow-sm">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    Nama
                  </p>
                  <p className="mt-1 text-lg font-semibold text-foreground">
                    {form.nama || "Belum diisi"}
                  </p>
                </div>
                <div className="rounded-2xl border border-border/80 bg-background/85 px-4 py-3 shadow-sm">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    Kategori
                  </p>
                  <p className="mt-1 text-lg font-semibold text-foreground">
                    {form.type}
                  </p>
                </div>
                <div className="rounded-2xl border border-border/80 bg-background/85 px-4 py-3 shadow-sm">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    Laporan
                  </p>
                  <p className="mt-1 text-lg font-semibold text-foreground">
                    {form.jenisLaporan || "-"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-5 p-6">
            <div className="grid gap-5 md:grid-cols-2 2xl:grid-cols-3">
            <div className="col-span-full flex items-center gap-3 rounded-[22px] border border-border bg-gradient-to-r from-navy/5 via-background to-background px-4 py-4 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-navy text-primary-foreground">
                <User size={18} />
              </div>
              <div>
                <p className="text-base font-semibold text-foreground">Identitas Utama</p>
                <p className="text-sm text-muted-foreground">
                  Data inti klien yang paling sering tampil dan dicek pada tabel.
                </p>
              </div>
            </div>
            <FieldBlock label="Nama Lengkap">
              <input
                value={form.nama}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, nama: e.target.value }))
                }
                className={fieldClass}
              />
            </FieldBlock>

            <FieldBlock label="Kategori Klien">
              <select
                value={form.type}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    type: e.target.value as Klien["type"],
                  }))
                }
                className={fieldClass}
              >
                <option value="BKD">BKD (Dewasa)</option>
                <option value="BKA">BKA (Anak)</option>
              </select>
            </FieldBlock>

            <FieldBlock label="Email">
              <input
                type="email"
                value={form.email}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, email: e.target.value }))
                }
                className={fieldClass}
              />
            </FieldBlock>

            <FieldBlock label="Tanggal Diterima">
              <input
                type="date"
                value={form.tanggalDiterima}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    tanggalDiterima: e.target.value,
                  }))
                }
                className={fieldClass}
              />
            </FieldBlock>

            <FieldBlock label="Residivis">
              <select
                value={form.residivis}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, residivis: e.target.value }))
                }
                className={fieldClass}
              >
                <option value="TIDAK">TIDAK</option>
                <option value="YA">YA</option>
              </select>
            </FieldBlock>

            <FieldBlock label="Jenis Kelamin">
              <select
                value={form.jenisKelamin}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, jenisKelamin: e.target.value }))
                }
                className={fieldClass}
              >
                <option value="">Pilih Jenis Kelamin</option>
                <option value="L">Laki-laki</option>
                <option value="P">Perempuan</option>
              </select>
            </FieldBlock>

            <FieldBlock label="Tempat Lahir">
              <input
                value={form.tempatLahir}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, tempatLahir: e.target.value }))
                }
                className={fieldClass}
              />
            </FieldBlock>

            <FieldBlock label="Tanggal Lahir">
              <input
                type="date"
                value={form.tanggalLahir}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, tanggalLahir: e.target.value }))
                }
                className={fieldClass}
              />
            </FieldBlock>

            <FieldBlock label="Agama">
              <select
                value={form.agama}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, agama: e.target.value }))
                }
                className={fieldClass}
              >
                <option value="">Pilih Agama</option>
                <option value="ISLAM">Islam</option>
                <option value="KRISTEN_PROTESTAN">Kristen Protestan</option>
                <option value="KATOLIK">Katolik</option>
                <option value="HINDU">Hindu</option>
                <option value="BUDHA">Budha</option>
              </select>
            </FieldBlock>

            <FieldBlock label="Pendidikan">
              <input
                value={form.pendidikan}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, pendidikan: e.target.value }))
                }
                className={fieldClass}
              />
            </FieldBlock>

            <FieldBlock label="Pekerjaan Semula">
              <input
                value={form.pekerjaanSemula}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    pekerjaanSemula: e.target.value,
                  }))
                }
                className={fieldClass}
              />
            </FieldBlock>

            <div className="col-span-full mt-2 flex items-center gap-3 rounded-[22px] border border-border bg-gradient-to-r from-emerald-500/5 via-background to-background px-4 py-4 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-600 text-white">
                <MapPin size={18} />
              </div>
              <div>
                <p className="text-base font-semibold text-foreground">Kontak Dan Wilayah</p>
                <p className="text-sm text-muted-foreground">
                  Informasi komunikasi, keluarga, dan domisili klien.
                </p>
              </div>
            </div>

            <FieldBlock label="Nomor HP Klien">
              <input
                value={form.nomorHpKlien}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    nomorHpKlien: e.target.value,
                  }))
                }
                className={fieldClass}
              />
            </FieldBlock>

            <FieldBlock label="Nama Ayah">
              <input
                value={form.namaAyah}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, namaAyah: e.target.value }))
                }
                className={fieldClass}
              />
            </FieldBlock>

            <FieldBlock label="Nomor HP Penjamin">
              <input
                value={form.nomorHpPenjamin}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    nomorHpPenjamin: e.target.value,
                  }))
                }
                className={fieldClass}
              />
            </FieldBlock>

            <FieldBlock label="Kelurahan">
              <input
                value={form.kelurahan}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, kelurahan: e.target.value }))
                }
                className={fieldClass}
              />
            </FieldBlock>

            <FieldBlock label="Kecamatan">
              <input
                value={form.kecamatan}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, kecamatan: e.target.value }))
                }
                className={fieldClass}
              />
            </FieldBlock>

            <FieldBlock label="Kabupaten">
              <input
                value={form.kabupaten}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, kabupaten: e.target.value }))
                }
                className={fieldClass}
              />
            </FieldBlock>

            <div className="col-span-full mt-2 flex items-center gap-3 rounded-[22px] border border-border bg-gradient-to-r from-amber-500/5 via-background to-background px-4 py-4 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-500 text-amber-950">
                <FileText size={18} />
              </div>
              <div>
                <p className="text-base font-semibold text-foreground">Dokumen Dan Pembimbingan</p>
                <p className="text-sm text-muted-foreground">
                  Nomor administrasi, asal UPT, dan jadwal pembimbingan.
                </p>
              </div>
            </div>

            <FieldBlock label="Nomor Register">
              <input
                value={form.nomorRegister}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    nomorRegister: e.target.value,
                  }))
                }
                className={fieldClass}
              />
            </FieldBlock>

            <FieldBlock label="Nomor SK">
              <input
                value={form.nomorSk}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, nomorSk: e.target.value }))
                }
                className={fieldClass}
              />
            </FieldBlock>

            <FieldBlock label="Tanggal SK">
              <input
                type="date"
                value={form.tanggalSk}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, tanggalSk: e.target.value }))
                }
                className={fieldClass}
              />
            </FieldBlock>

            <FieldBlock label="UPT Asal">
              <select
                value={form.uptAsal}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, uptAsal: e.target.value }))
                }
                className={fieldClass}
              >
                <option value="">Pilih UPT Asal</option>
                <option value="LAPAS KELAS II B MUARA DUA">
                  LAPAS KELAS II B MUARA DUA
                </option>
                <option value="LAPAS KELAS II B MARTAPURA">
                  LAPAS KELAS II B MARTAPURA
                </option>
                <option value="RUTAN KELAS II BATURAJA">
                  RUTAN KELAS II BATURAJA
                </option>
              </select>
            </FieldBlock>

            <FieldBlock label="Masa Pembimbingan">
              <select
                value={form.masaPembimbingan}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    masaPembimbingan: e.target.value,
                  }))
                }
                className={fieldClass}
              >
                <option value="">Pilih Masa Pembimbingan</option>
                <option value="AWAL">AWAL</option>
                <option value="LANJUTAN">LANJUTAN</option>
                <option value="PENGAKHIRAN">PENGAKHIRAN</option>
              </select>
            </FieldBlock>

            <FieldBlock label="Tanggal Pembimbingan Awal">
              <input
                type="date"
                value={form.tanggalPembimbinganAwal}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    tanggalPembimbinganAwal: e.target.value,
                  }))
                }
                className={fieldClass}
              />
            </FieldBlock>

            <FieldBlock label="Tanggal Pembimbingan Lanjutan">
              <input
                type="date"
                value={form.tanggalPembimbinganLanjutan}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    tanggalPembimbinganLanjutan: e.target.value,
                  }))
                }
                className={fieldClass}
              />
            </FieldBlock>

            <FieldBlock label="Tanggal Pembimbingan Akhir">
              <input
                type="date"
                value={form.tanggalPembimbinganAkhir}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    tanggalPembimbinganAkhir: e.target.value,
                  }))
                }
                className={fieldClass}
              />
            </FieldBlock>

            <div className="col-span-full mt-2 flex items-center gap-3 rounded-[22px] border border-border bg-gradient-to-r from-rose-500/5 via-background to-background px-4 py-4 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-600 text-white">
                <Scale size={18} />
              </div>
              <div>
                <p className="text-base font-semibold text-foreground">Perkara Dan Catatan</p>
                <p className="text-sm text-muted-foreground">
                  Detail pidana, laporan, dan keterangan tambahan klien.
                </p>
              </div>
            </div>

            <FieldBlock label="Perkara">
              <input
                value={form.perkara}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, perkara: e.target.value }))
                }
                className={fieldClass}
              />
            </FieldBlock>

            <FieldBlock label="Masa Pidana">
              <input
                value={form.masaPidana}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, masaPidana: e.target.value }))
                }
                className={fieldClass}
              />
            </FieldBlock>

            <FieldBlock label="Tanggal Ditahan">
              <input
                type="date"
                value={form.tanggalDitahan}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    tanggalDitahan: e.target.value,
                  }))
                }
                className={fieldClass}
              />
            </FieldBlock>

            <FieldBlock label="2/3 MP">
              <input
                value={form.duaPerTigaMp}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    duaPerTigaMp: e.target.value,
                  }))
                }
                className={fieldClass}
              />
            </FieldBlock>

            <FieldBlock label="Ekspirasi">
              <input
                type="date"
                value={form.ekspirasi}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, ekspirasi: e.target.value }))
                }
                className={fieldClass}
              />
            </FieldBlock>

            <FieldBlock label="Jenis Laporan">
              <select
                value={form.jenisLaporan}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    jenisLaporan: e.target.value,
                  }))
                }
                className={fieldClass}
              >
                <option value="">Pilih Jenis Laporan</option>
                <option value="ASIMILAI">ASIMILAI</option>
                <option value="ASMILIASI RUMAH">ASMILIASI RUMAH</option>
                <option value="PB">PB</option>
                <option value="CMB">CMB</option>
                <option value="CB">CB</option>
              </select>
            </FieldBlock>

            <FieldBlock label="Nama PK">
              <select
                value={form.namaPk}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, namaPk: e.target.value }))
                }
                disabled={pkLoading}
                className={fieldClass}
              >
                <option value="">
                  {pkLoading ? "Memuat daftar PK..." : "Pilih nama PK"}
                </option>
                {form.namaPk &&
                  !pkOptions.some((pk) => pk.nama === form.namaPk) && (
                    <option value={form.namaPk}>{form.namaPk}</option>
                  )}
                {pkOptions.map((pk) => (
                  <option key={pk.id} value={pk.nama}>
                    {pk.nama}
                    {pk.jabatan ? ` (${pk.jabatan})` : ""}
                  </option>
                ))}
              </select>
              {pkError && (
                <p className="text-xs text-destructive">
                  Gagal memuat daftar PK.
                </p>
              )}
            </FieldBlock>

            <FieldBlock label="Keterangan Lain" className="md:col-span-2 2xl:col-span-3">
              <textarea
                value={form.keteranganLain}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    keteranganLain: e.target.value,
                  }))
                }
                rows={4}
                className={textareaClass}
              />
            </FieldBlock>
          </div>

          </div>

          <div className="flex flex-col gap-3 border-t border-border bg-muted/20 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-sm text-muted-foreground">
              Simpan perubahan setelah semua bagian terisi dengan benar.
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
                      className="rounded-xl bg-navy px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-navy-light"
                    >
                      Simpan Perubahan
                    </button>
                  }
                />
              ) : (
                <button
                  onClick={handleSave}
                  className="rounded-xl bg-navy px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-navy-light"
                >
                  Simpan Data
                </button>
              )}
              <button
                onClick={resetForm}
                className="rounded-xl bg-background px-5 py-2.5 text-sm font-semibold text-foreground shadow-sm ring-1 ring-border transition hover:bg-muted"
              >
                Tutup Form
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="bg-card rounded-xl shadow-sm border border-border overflow-hidden">
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[5200px] text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left px-6 py-5 font-medium text-muted-foreground">
                  NO
                </th>
                {TABLE_COLUMNS.map((column) => (
                  <th
                    key={column.key}
                    className="text-left px-6 py-5 font-medium text-muted-foreground whitespace-nowrap"
                  >
                    {column.label}
                  </th>
                ))}
                <th className="text-right px-6 py-5 font-medium text-muted-foreground whitespace-nowrap">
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
                      <td className="px-6 py-6 font-medium text-foreground align-top">
                        {rowNumber}
                      </td>
                      {TABLE_COLUMNS.map((column) => (
                        <td
                          key={column.key}
                          className="px-6 py-6 text-muted-foreground align-top leading-7 min-w-[150px]"
                        >
                          {renderCell(k, column)}
                        </td>
                      ))}
                      <td className="px-6 py-6 text-right align-top whitespace-nowrap">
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
                    colSpan={TABLE_COLUMNS.length + 2}
                    className="p-6 text-center text-sm text-muted-foreground"
                  >
                    Data klien tidak ditemukan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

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

      <ImageLightbox
        image={lightboxImage}
        onClose={() => setLightboxImage(null)}
        ariaLabel="Preview foto klien"
      />
    </div>
  );
};

export default KlienPage;
