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
  Eye,
  Camera,
  Image as ImageIcon,
  Download,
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
  statusPerkawinan: string;
  kewarganegaraan: string;
  pekerjaanTerakhir: string;
  tinggiBadan: string;
  beratBadan: string;
  jenisKelamin: string;
  type: Klien["type"];
  agama: string;
  alamatLengkap: string;
  nomorHpKlien: string;
  namaAyah: string;
  tanggalLahirAyah: string;
  pekerjaanAyah: string;
  tempatTinggalAyah: string;
  namaIbu: string;
  tanggalLahirIbu: string;
  pekerjaanIbu: string;
  tempatTinggalIbu: string;
  namaPasangan: string;
  tanggalLahirPasangan: string;
  asalPasangan: string;
  namaAnak: string;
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
  fotoTampakDepan?: File | null;
  fotoTampakKanan?: File | null;
  fotoTampakKiri?: File | null;
  fotoCiriKhusus?: File | null;
  fotoCacatTubuh?: File | null;
};

type TableColumn = {
  key: string;
  label: string;
  type?: "date" | "datetime" | "image" | "badge" | "text" | "custom";
  headerClassName?: string;
  cellClassName?: string;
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
  status_perkawinan?: string | null;
  kewarganegaraan?: string | null;
  pekerjaan_terakhir?: string | null;
  tinggi_badan?: string | null;
  berat_badan?: string | null;
  agama?: string | null;
  nomor_hp_klien?: string | null;
  nama_ayah?: string | null;
  tanggal_lahir_ayah?: string | null;
  pekerjaan_ayah?: string | null;
  tempat_tinggal_ayah?: string | null;
  nama_ibu?: string | null;
  tanggal_lahir_ibu?: string | null;
  pekerjaan_ibu?: string | null;
  tempat_tinggal_ibu?: string | null;
  nama_pasangan?: string | null;
  tanggal_lahir_pasangan?: string | null;
  asal_pasangan?: string | null;
  nama_anak?: string | null;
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
  alamat_lengkap?: string | null;
  keterangan?: string | null;
  wajib_lapor_done?: number | null;
};

const STATUS_PERKAWINAN_OPTIONS = [
  { value: "BELUM KAWIN", label: "Belum Kawin" },
  { value: "KAWIN", label: "Kawin" },
  { value: "CERAI HIDUP", label: "Cerai Hidup" },
  { value: "CERAI MATI", label: "Cerai Mati" },
];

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
  { key: "statusPerkawinan", label: "Status Perkawinan" },
  { key: "kewarganegaraan", label: "Kewarganegaraan" },
  { key: "pekerjaanTerakhir", label: "Pekerjaan Terakhir" },
  { key: "tinggiBadan", label: "Tinggi Badan" },
  { key: "beratBadan", label: "Berat Badan" },
  { key: "jenisKelamin", label: "Jenis Kelamin" },
  { key: "agama", label: "Agama" },
  {
    key: "alamatLengkap",
    label: "Alamat Lengkap",
    headerClassName: "min-w-[360px]",
    cellClassName: "min-w-[360px]",
  },
  { key: "nomorHpKlien", label: "Nomor HP Klien" },
  { key: "namaAyah", label: "Nama Ayah" },
  { key: "tanggalLahirAyah", label: "Tanggal Lahir Ayah", type: "date" },
  { key: "pekerjaanAyah", label: "Pekerjaan Ayah" },
  {
    key: "tempatTinggalAyah",
    label: "Tempat Tinggal Ayah",
    headerClassName: "min-w-[360px]",
    cellClassName: "min-w-[360px]",
  },
  { key: "namaIbu", label: "Nama Ibu" },
  { key: "tanggalLahirIbu", label: "Tanggal Lahir Ibu", type: "date" },
  { key: "pekerjaanIbu", label: "Pekerjaan Ibu" },
  {
    key: "tempatTinggalIbu",
    label: "Tempat Tinggal Ibu",
    headerClassName: "min-w-[360px]",
    cellClassName: "min-w-[360px]",
  },
  { key: "namaPasangan", label: "Nama Istri / Suami" },
  { key: "tanggalLahirPasangan", label: "Tanggal Lahir Istri / Suami", type: "date" },
  { key: "asalPasangan", label: "Asal Istri / Suami" },
  { key: "namaAnak", label: "Nama Anak-anak" },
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
  { key: "berkasPendaftaran", label: "Berkas pendaftaran", type: "custom" },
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
  statusPerkawinan: "",
  kewarganegaraan: "",
  pekerjaanTerakhir: "",
  tinggiBadan: "",
  beratBadan: "",
  jenisKelamin: "",
  type: "BKD",
  agama: "",
  alamatLengkap: "",
  nomorHpKlien: "",
  namaAyah: "",
  tanggalLahirAyah: "",
  pekerjaanAyah: "",
  tempatTinggalAyah: "",
  namaIbu: "",
  tanggalLahirIbu: "",
  pekerjaanIbu: "",
  tempatTinggalIbu: "",
  namaPasangan: "",
  tanggalLahirPasangan: "",
  asalPasangan: "",
  namaAnak: "",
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
  fotoTampakDepan: null,
  fotoTampakKanan: null,
  fotoTampakKiri: null,
  fotoCiriKhusus: null,
  fotoCacatTubuh: null,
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

const FileInput = ({
  label,
  onChange,
  currentImage,
}: {
  label: string;
  onChange: (file: File | null) => void;
  currentImage?: string | null;
}) => {
  const [preview, setPreview] = useState<string | null>(null);

  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold text-foreground">{label}</p>
      <div className="flex items-center gap-4">
        {(preview || currentImage) && (
          <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl border border-border bg-muted">
            <img
              src={
                preview ||
                (currentImage?.startsWith("http")
                  ? currentImage
                  : currentImage?.startsWith("uploads")
                    ? `http://localhost:5000/${currentImage}`
                    : `/api/${currentImage}`)
              }
              alt={label}
              className="h-full w-full object-cover"
            />
          </div>
        )}
        <label className="flex group min-h-[80px] flex-1 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border/60 bg-muted/5 py-3 transition-all hover:border-navy/40 hover:bg-navy/5">
          <div className="flex items-center gap-2">
            <Camera
              size={18}
              className="text-muted-foreground group-hover:text-navy transition-colors"
            />
            <span className="text-xs font-medium text-muted-foreground group-hover:text-foreground">
              {preview ? "Ganti Foto" : "Unggah Foto"}
            </span>
          </div>
          <input
            type="file"
            className="hidden"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0] || null;
              onChange(file);
              if (file) {
                const reader = new FileReader();
                reader.onloadend = () => setPreview(reader.result as string);
                reader.readAsDataURL(file);
              }
            }}
          />
        </label>
      </div>
    </div>
  );
};

const calculateTargetWajibLapor = (
  start: string | undefined,
  end: string | undefined,
) => {
  if (!start || !end) return "-";
  try {
    const startDate = new Date(start);
    const endDate = new Date(end);
    if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) return "-";

    const diffMonths =
      (endDate.getFullYear() - startDate.getFullYear()) * 12 +
      (endDate.getMonth() - startDate.getMonth());

    return Math.max(0, diffMonths + 1);
  } catch {
    return "-";
  }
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
  statusPerkawinan: item.status_perkawinan ?? "",
  kewarganegaraan: item.kewarganegaraan ?? "",
  pekerjaanTerakhir: item.pekerjaan_terakhir ?? "",
  tinggiBadan: item.tinggi_badan ?? "",
  beratBadan: item.berat_badan ?? "",
  agama: item.agama ?? "",
  nomorHpKlien: item.nomor_hp_klien ?? "",
  namaAyah: item.nama_ayah ?? "",
  tanggalLahirAyah: formatDateValue(item.tanggal_lahir_ayah),
  pekerjaanAyah: item.pekerjaan_ayah ?? "",
  tempatTinggalAyah: item.tempat_tinggal_ayah ?? "",
  namaIbu: item.nama_ibu ?? "",
  tanggalLahirIbu: formatDateValue(item.tanggal_lahir_ibu),
  pekerjaanIbu: item.pekerjaan_ibu ?? "",
  tempatTinggalIbu: item.tempat_tinggal_ibu ?? "",
  namaPasangan: item.nama_pasangan ?? "",
  tanggalLahirPasangan: formatDateValue(item.tanggal_lahir_pasangan),
  asalPasangan: item.asal_pasangan ?? "",
  namaAnak: item.nama_anak ?? "",
  nomorHpPenjamin: item.nomor_hp_penjamin ?? "",
  nomorRegister: item.nomor_register ?? "",
  nomorSk: item.nomor_sk ?? "",
  tanggalSk: formatDateValue(item.tanggal_sk),
  uptAsal: item.upt_asal ?? "",
  masaPembimbingan: item.masa_pembimbingan ?? "",
  tanggalPembimbinganAwal: formatDateValue(item.tanggal_pembimbingan_awal),
  tanggalPembimbinganLanjutan: formatDateValue(
    item.tanggal_pembimbingan_lanjutan,
  ),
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
  alamatLengkap: item.alamat_lengkap ?? "",
  keterangan: item.keterangan ?? item.keterangan_lain ?? "",
  wajib_lapor_done: item.wajib_lapor_done ?? 0,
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
  const [formTab, setFormTab] = useState("biodata");
  const [form, setForm] = useState<KlienForm>(createEmptyForm());
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    alt: string;
  } | null>(null);
  const { toast } = useToast();

  const API_URL = "/api/klien";
  const baseUrl = (axios.defaults.baseURL || "http://localhost:5000").replace(
    /\/$/,
    "",
  );

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const [selectedKlienForHistory, setSelectedKlienForHistory] =
    useState<Klien | null>(null);
  const [selectedHistoryDetail, setSelectedHistoryDetail] =
    useState<any | null>(null);
  const [history, setHistory] = useState<any[]>([]);
  const [historyLoading, setHistoryLoading] = useState(false);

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

  const fetchHistory = async (clientId: string) => {
    setHistoryLoading(true);
    try {
      const res = await axios.get(`/api/wajib-lapor/history/${clientId}`);
      setHistory(res.data);
    } catch (err) {
      toast({
        title: "Error",
        description: "Gagal memuat histori wajib lapor",
        variant: "destructive",
      });
    } finally {
      setHistoryLoading(false);
    }
  };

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
      const formData = new FormData();

      // Append all text fields
      Object.entries(form).forEach(([key, value]) => {
        if (value instanceof File) {
          formData.append(key, value);
        } else if (value !== null && value !== undefined) {
          formData.append(key, String(value));
        }
      });

      // Special mappings (consistent with previous logic)
      formData.append("tindakPidana", form.perkara || "");
      formData.append("program", form.jenisLaporan || "");
      formData.append("lamaPidana", form.masaPidana || "");
      formData.append("ekspirasiAkhir", form.ekspirasi || "");
      formData.append("keterangan", form.keteranganLain || "");

      const config = {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      };

      if (editing) {
        await axios.put(`${API_URL}/${editing.id}`, formData, config);
        toast({ title: "Berhasil", description: "Klien diperbarui" });
      } else {
        await axios.post(API_URL, formData, config);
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

  const getBerkasPendaftaranUrl = (
    id: string,
    mode: "inline" | "download" = "download",
  ) => `${baseUrl}${API_URL}/${id}/berkas-pendaftaran?mode=${mode}`;

  const getBerkasPendaftaranPreviewUrl = (id: string) =>
    `${baseUrl}${API_URL}/${id}/berkas-pendaftaran/preview`;

  const handlePreviewBerkasPendaftaran = async (id: string) => {
    try {
      window.open(
        getBerkasPendaftaranPreviewUrl(id),
        "_blank",
        "noopener,noreferrer",
      );
    } catch (err: unknown) {
      toast({
        title: "Error",
        description: getErrorMessage(err),
        variant: "destructive",
      });
    }
  };

  const handleDownloadBerkasPendaftaran = async (id: string) => {
    try {
      const link = document.createElement("a");
      link.href = getBerkasPendaftaranUrl(id, "download");
      link.rel = "noopener noreferrer";
      document.body.appendChild(link);
      link.click();
      link.remove();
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
      statusPerkawinan: k.statusPerkawinan || "",
      kewarganegaraan: k.kewarganegaraan || "",
      pekerjaanTerakhir: k.pekerjaanTerakhir || "",
      tinggiBadan: k.tinggiBadan || "",
      beratBadan: k.beratBadan || "",
      jenisKelamin: k.jenisKelamin,
      type: k.type,
      agama: k.agama || "",
      alamatLengkap: k.alamatLengkap,
      nomorHpKlien: k.nomorHpKlien || "",
      namaAyah: k.namaAyah || "",
      tanggalLahirAyah: k.tanggalLahirAyah || "",
      pekerjaanAyah: k.pekerjaanAyah || "",
      tempatTinggalAyah: k.tempatTinggalAyah || "",
      namaIbu: k.namaIbu || "",
      tanggalLahirIbu: k.tanggalLahirIbu || "",
      pekerjaanIbu: k.pekerjaanIbu || "",
      tempatTinggalIbu: k.tempatTinggalIbu || "",
      namaPasangan: k.namaPasangan || "",
      tanggalLahirPasangan: k.tanggalLahirPasangan || "",
      asalPasangan: k.asalPasangan || "",
      namaAnak: k.namaAnak || "",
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
    setFormTab("biodata");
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

    if (column.key === "wajib_lapor_summary") {
      const target = calculateTargetWajibLapor(
        item.tanggalPembimbinganAwal,
        item.tanggalPembimbinganAkhir,
      );
      const done = item.wajib_lapor_done || 0;

      return (
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-navy bg-navy/5 px-2 py-0.5 rounded">
              {done} / {target}
            </span>
            <button
              onClick={() => {
                setSelectedKlienForHistory(item);
                fetchHistory(item.id);
              }}
              className="group flex h-7 w-7 items-center justify-center rounded-lg border border-border bg-background shadow-sm transition-all hover:border-navy/30 hover:bg-navy/5"
              title="Lihat Histori Wajib Lapor"
            >
              <Eye
                size={14}
                className="text-muted-foreground transition-colors group-hover:text-navy"
              />
            </button>
          </div>
          <div className="h-1 w-24 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full bg-navy transition-all"
              style={{
                width: `${Math.min(100, (done / (typeof target === "number" ? target : 1)) * 100)}%`,
              }}
            />
          </div>
        </div>
      );
    }

    if (column.key === "berkasPendaftaran") {
      return (
        <div className="flex min-w-[190px] flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => void handlePreviewBerkasPendaftaran(item.id)}
            className="inline-flex items-center gap-1 rounded-xl border border-border bg-background px-3 py-2 text-xs font-semibold text-foreground shadow-sm transition hover:border-navy/30 hover:bg-navy/5"
          >
            <Eye size={14} />
            Lihat PDF
          </button>
          <button
            type="button"
            onClick={() => void handleDownloadBerkasPendaftaran(item.id)}
            className="inline-flex items-center gap-1 rounded-xl bg-navy px-3 py-2 text-xs font-semibold text-primary-foreground shadow-sm transition hover:bg-navy-light"
          >
            <Download size={14} />
            Download
          </button>
        </div>
      );
    }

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
        return (
          <div className="flex h-20 w-20 items-center justify-center rounded-xl border border-dashed border-border bg-muted/30 text-[11px] font-medium text-muted-foreground">
            Tidak ada
          </div>
        );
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
          className="group block"
        >
          <figure className="h-20 w-20 overflow-hidden rounded-xl border border-border bg-background shadow-sm transition group-hover:-translate-y-0.5 group-hover:shadow-md">
            <img
              src={src}
              alt={`${column.label} ${item.nama}`}
              className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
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

    if (
      column.key === "agama" ||
      column.key === "masaPembimbingan" ||
      column.key === "statusPerkawinan"
    ) {
      return formatEnumText(String(value || "")) || "-";
    }

    return (
      <div className="max-w-[240px] whitespace-normal break-words text-sm leading-6 text-muted-foreground">
        {String(value || "-")}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold text-foreground">Kelola Klien</h1>
          <p className="text-sm text-muted-foreground">
            Semua data klien yang sudah di-ACC dari registrasi online kini
            tampil penuh di halaman ini.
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
                    Form ini dibagi per bagian agar data panjang tetap mudah
                    dibaca dan diisi dengan susunan yang lebih rapi.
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

          {/* Tab Navigation */}
          <div className="flex flex-wrap gap-2 border-b border-border bg-muted/30 px-6 py-3">
            {[
              { id: "biodata", label: "Biodata & Identitas", icon: User },
              { id: "kontak", label: "Kontak & Wilayah", icon: MapPin },
              { id: "hukum", label: "Hukum & Pembimbingan", icon: Scale },
              { id: "foto", label: "Foto Dokumentasi", icon: Camera },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFormTab(tab.id)}
                className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
                  formTab === tab.id
                    ? "bg-navy text-primary-foreground shadow-md shadow-navy/20"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <tab.icon size={16} />
                {tab.label}
              </button>
            ))}
          </div>

          <div className="p-8">
            <div className="grid gap-6 md:grid-cols-2 2xl:grid-cols-3">
              {/* SECTION: BIODATA */}
              {formTab === "biodata" && (
                <>
                  <div className="col-span-full flex items-center gap-3 rounded-[22px] border border-border bg-gradient-to-r from-navy/5 via-background to-background px-4 py-4 shadow-sm">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-navy text-primary-foreground">
                      <User size={18} />
                    </div>
                    <div>
                      <p className="text-base font-semibold text-foreground">
                        Identitas & Biodata
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Data identitas inti, kelahiran, dan informasi personal
                        klien.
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
                        setForm((prev) => ({
                          ...prev,
                          residivis: e.target.value,
                        }))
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
                        setForm((prev) => ({
                          ...prev,
                          jenisKelamin: e.target.value,
                        }))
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
                        setForm((prev) => ({
                          ...prev,
                          tempatLahir: e.target.value,
                        }))
                      }
                      className={fieldClass}
                    />
                  </FieldBlock>
                  <FieldBlock label="Tanggal Lahir">
                    <input
                      type="date"
                      value={form.tanggalLahir}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          tanggalLahir: e.target.value,
                        }))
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
                      <option value="KRISTEN_PROTESTAN">
                        Kristen Protestan
                      </option>
                      <option value="KATOLIK">Katolik</option>
                      <option value="HINDU">Hindu</option>
                      <option value="BUDHA">Budha</option>
                    </select>
                  </FieldBlock>
                  <FieldBlock label="Pendidikan">
                    <input
                      value={form.pendidikan}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          pendidikan: e.target.value,
                        }))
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
                  <FieldBlock label="Status Perkawinan">
                    <select
                      value={form.statusPerkawinan}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          statusPerkawinan: e.target.value,
                        }))
                      }
                      className={fieldClass}
                    >
                      <option value="">Pilih Status Perkawinan</option>
                      {STATUS_PERKAWINAN_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </FieldBlock>
                  <FieldBlock label="Kewarganegaraan">
                    <input
                      value={form.kewarganegaraan}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          kewarganegaraan: e.target.value,
                        }))
                      }
                      className={fieldClass}
                    />
                  </FieldBlock>
                  <FieldBlock label="Pekerjaan Terakhir">
                    <input
                      value={form.pekerjaanTerakhir}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          pekerjaanTerakhir: e.target.value,
                        }))
                      }
                      className={fieldClass}
                    />
                  </FieldBlock>
                  <FieldBlock label="Tinggi Badan">
                    <input
                      value={form.tinggiBadan}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          tinggiBadan: e.target.value,
                        }))
                      }
                      className={fieldClass}
                    />
                  </FieldBlock>
                  <FieldBlock label="Berat Badan">
                    <input
                      value={form.beratBadan}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          beratBadan: e.target.value,
                        }))
                      }
                      className={fieldClass}
                    />
                  </FieldBlock>
                </>
              )}

              {/* SECTION: KONTAK & WILAYAH */}
              {formTab === "kontak" && (
                <>
                  <div className="col-span-full flex items-center gap-3 rounded-[22px] border border-border bg-gradient-to-r from-emerald-500/5 via-background to-background px-4 py-4 shadow-sm">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-600 text-white">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <p className="text-base font-semibold text-foreground">
                        Kontak Dan Wilayah
                      </p>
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
                        setForm((prev) => ({
                          ...prev,
                          namaAyah: e.target.value,
                        }))
                      }
                      className={fieldClass}
                    />
                  </FieldBlock>

                  <FieldBlock label="Tanggal Lahir Ayah">
                    <input
                      type="date"
                      value={form.tanggalLahirAyah}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          tanggalLahirAyah: e.target.value,
                        }))
                      }
                      className={fieldClass}
                    />
                  </FieldBlock>

                  <FieldBlock label="Pekerjaan Ayah">
                    <input
                      value={form.pekerjaanAyah}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          pekerjaanAyah: e.target.value,
                        }))
                      }
                      className={fieldClass}
                    />
                  </FieldBlock>

                  <FieldBlock label="Tempat Tinggal Ayah" className="md:col-span-2">
                    <textarea
                      value={form.tempatTinggalAyah}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          tempatTinggalAyah: e.target.value,
                        }))
                      }
                      className={textareaClass}
                      rows={3}
                    />
                  </FieldBlock>

                  <FieldBlock label="Nama Ibu">
                    <input
                      value={form.namaIbu}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          namaIbu: e.target.value,
                        }))
                      }
                      className={fieldClass}
                    />
                  </FieldBlock>

                  <FieldBlock label="Tanggal Lahir Ibu">
                    <input
                      type="date"
                      value={form.tanggalLahirIbu}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          tanggalLahirIbu: e.target.value,
                        }))
                      }
                      className={fieldClass}
                    />
                  </FieldBlock>

                  <FieldBlock label="Pekerjaan Ibu">
                    <input
                      value={form.pekerjaanIbu}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          pekerjaanIbu: e.target.value,
                        }))
                      }
                      className={fieldClass}
                    />
                  </FieldBlock>

                  <FieldBlock label="Tempat Tinggal Ibu" className="md:col-span-2">
                    <textarea
                      value={form.tempatTinggalIbu}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          tempatTinggalIbu: e.target.value,
                        }))
                      }
                      className={textareaClass}
                      rows={3}
                    />
                  </FieldBlock>

                  <FieldBlock label="Nama Istri / Suami">
                    <input
                      value={form.namaPasangan}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          namaPasangan: e.target.value,
                        }))
                      }
                      className={fieldClass}
                    />
                  </FieldBlock>

                  <FieldBlock label="Tanggal Lahir Istri / Suami">
                    <input
                      type="date"
                      value={form.tanggalLahirPasangan}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          tanggalLahirPasangan: e.target.value,
                        }))
                      }
                      className={fieldClass}
                    />
                  </FieldBlock>

                  <FieldBlock label="Asal Istri / Suami">
                    <input
                      value={form.asalPasangan}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          asalPasangan: e.target.value,
                        }))
                      }
                      className={fieldClass}
                    />
                  </FieldBlock>

                  <FieldBlock label="Nama Anak-anak" className="md:col-span-3">
                    <textarea
                      value={form.namaAnak}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          namaAnak: e.target.value,
                        }))
                      }
                      className={textareaClass}
                      rows={3}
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

                  <FieldBlock label="Alamat Lengkap" className="md:col-span-3">
                    <textarea
                      value={form.alamatLengkap}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          alamatLengkap: e.target.value,
                        }))
                      }
                      className={textareaClass}
                      rows={3}
                    />
                  </FieldBlock>
                </>
              )}

              <div className="col-span-full mt-2 flex items-center gap-3 rounded-[22px] border border-border bg-gradient-to-r from-amber-500/5 via-background to-background px-4 py-4 shadow-sm">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-500 text-amber-950">
                  <FileText size={18} />
                </div>
                <div>
                  <p className="text-base font-semibold text-foreground">
                    Dokumen Dan Pembimbingan
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Nomor administrasi, asal UPT, dan jadwal pembimbingan.
                  </p>
                </div>
              </div>

              {/* SECTION: HUKUM & PEMBIMMBINGAN */}
              {formTab === "hukum" && (
                <>
                  <div className="col-span-full flex items-center gap-3 rounded-[22px] border border-border bg-gradient-to-r from-amber-500/5 via-background to-background px-4 py-4 shadow-sm">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-500 text-amber-950">
                      <FileText size={18} />
                    </div>
                    <div>
                      <p className="text-base font-semibold text-foreground">
                        Hukum & Pembimbingan
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Detail pidana, jadwal pembimbingan, dan administrasi
                        hukum klien.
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
                        setForm((prev) => ({
                          ...prev,
                          nomorSk: e.target.value,
                        }))
                      }
                      className={fieldClass}
                    />
                  </FieldBlock>

                  <FieldBlock label="Tanggal SK">
                    <input
                      type="date"
                      value={form.tanggalSk}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          tanggalSk: e.target.value,
                        }))
                      }
                      className={fieldClass}
                    />
                  </FieldBlock>

                  <FieldBlock label="Asal UPT">
                    <select
                      value={form.uptAsal}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          uptAsal: e.target.value,
                        }))
                      }
                      className={fieldClass}
                    >
                      <option value="">Pilih UPT</option>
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
                      <option value="">Pilih Masa</option>
                      <option value="AWAL">AWAL</option>
                      <option value="LANJUTAN">LANJUTAN</option>
                      <option value="PENGAKHIRAN">PENGAKHIRAN</option>
                    </select>
                  </FieldBlock>

                  <FieldBlock label="Pembimbingan Awal">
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

                  <FieldBlock label="Pembimbingan Akhir">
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

                  <FieldBlock label="Perkara">
                    <input
                      value={form.perkara}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          perkara: e.target.value,
                        }))
                      }
                      className={fieldClass}
                    />
                  </FieldBlock>

                  <FieldBlock label="Masa Pidana">
                    <input
                      value={form.masaPidana}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          masaPidana: e.target.value,
                        }))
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

                  <FieldBlock label="Ekspirasi">
                    <input
                      type="date"
                      value={form.ekspirasi}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          ekspirasi: e.target.value,
                        }))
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
                      <option value="">Pilih Laporan</option>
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
                        {pkLoading ? "Memuat..." : "Pilih PK"}
                      </option>
                      {form.namaPk &&
                        !pkOptions.some((p) => p.nama === form.namaPk) && (
                          <option value={form.namaPk}>{form.namaPk}</option>
                        )}
                      {pkOptions.map((pk) => (
                        <option key={pk.id} value={pk.nama}>
                          {pk.nama}
                        </option>
                      ))}
                    </select>
                  </FieldBlock>

                  <FieldBlock
                    label="Keterangan Lain"
                    className="md:col-span-2 2xl:col-span-3"
                  >
                    <textarea
                      value={form.keteranganLain}
                      onChange={(e) =>
                        setForm((p) => ({
                          ...p,
                          keteranganLain: e.target.value,
                        }))
                      }
                      rows={4}
                      className={textareaClass}
                    />
                  </FieldBlock>
                </>
              )}

              {/* SECTION: FOTO DOKUMENTASI */}
              {formTab === "foto" && (
                <>
                  <div className="col-span-full flex items-center gap-3 rounded-[22px] border border-border bg-gradient-to-r from-blue-500/5 via-background to-background px-4 py-4 shadow-sm">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-white">
                      <ImageIcon size={18} />
                    </div>
                    <div>
                      <p className="text-base font-semibold text-foreground">
                        Foto Dokumentasi Klien
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Unggah foto terbaru klien sebagai identitas visual
                        instansi.
                      </p>
                    </div>
                  </div>

                  <FileInput
                    label="Tampak Depan"
                    currentImage={editing?.fotoTampakDepan}
                    onChange={(file) =>
                      setForm((p) => ({ ...p, fotoTampakDepan: file }))
                    }
                  />
                  <FileInput
                    label="Tampak Kanan"
                    currentImage={editing?.fotoTampakKanan}
                    onChange={(file) =>
                      setForm((p) => ({ ...p, fotoTampakKanan: file }))
                    }
                  />
                  <FileInput
                    label="Tampak Kiri"
                    currentImage={editing?.fotoTampakKiri}
                    onChange={(file) =>
                      setForm((p) => ({ ...p, fotoTampakKiri: file }))
                    }
                  />
                  <FileInput
                    label="Ciri Khusus"
                    currentImage={editing?.fotoCiriKhusus}
                    onChange={(file) =>
                      setForm((p) => ({ ...p, fotoCiriKhusus: file }))
                    }
                  />
                  <FileInput
                    label="Cacat Tubuh"
                    currentImage={editing?.fotoCacatTubuh}
                    onChange={(file) =>
                      setForm((p) => ({ ...p, fotoCacatTubuh: file }))
                    }
                  />
                </>
              )}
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

      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[7600px] text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-4 py-4 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  NO
                </th>
                {TABLE_COLUMNS.map((column) => (
                  <th
                    key={column.key}
                    className={`whitespace-nowrap px-4 py-4 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground ${column.headerClassName || ""}`}
                  >
                    {column.label}
                  </th>
                ))}
                <th className="whitespace-nowrap px-4 py-4 text-right text-xs font-semibold uppercase tracking-wide text-muted-foreground">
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
                      className="border-b border-border/80 align-top transition-colors hover:bg-muted/20"
                    >
                      <td className="px-4 py-5 align-top font-semibold text-foreground">
                        {rowNumber}
                      </td>
                      {TABLE_COLUMNS.map((column) => (
                        <td
                          key={column.key}
                          className={`min-w-[150px] px-4 py-5 align-top leading-6 text-muted-foreground ${column.cellClassName || ""}`}
                        >
                          {renderCell(k, column)}
                        </td>
                      ))}
                      <td className="whitespace-nowrap px-4 py-5 text-right align-top">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => handleEdit(k)}
                            className="rounded-lg p-2 text-navy transition hover:bg-navy/10"
                            aria-label={`Edit klien ${k.nama}`}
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
                                className="rounded-lg p-2 text-destructive transition hover:bg-destructive/10"
                                aria-label={`Hapus klien ${k.nama}`}
                              >
                                <Trash2 size={16} />
                              </button>
                            }
                          />
                        </div>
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

      {/* Histori Wajib Lapor Detail Dialog */}
      {selectedHistoryDetail && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/60 p-4 backdrop-blur-md"
          onClick={() => setSelectedHistoryDetail(null)}
        >
          <div
            className="w-full max-w-xl overflow-hidden rounded-2xl bg-card shadow-[0_32px_64px_-12px_rgba(0,0,0,0.5)] ring-1 ring-navy/20"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between bg-gradient-to-r from-navy to-navy-light p-5 text-primary-foreground">
              <div>
                <h3 className="text-lg font-bold">Detail Form Wajib Lapor</h3>
                <p className="text-xs opacity-80">
                  Data yang diisi klien pada saat pelaporan
                </p>
              </div>
              <button
                onClick={() => setSelectedHistoryDetail(null)}
                className="rounded-lg p-2 hover:bg-white/10 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="max-h-[70vh] overflow-y-auto p-6 space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-1">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Nama Lengkap Lapor</p>
                  <p className="text-sm font-semibold text-foreground">{selectedHistoryDetail.nama_lengkap || "-"}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Kategori Klien</p>
                  <p className="text-sm font-semibold text-foreground">{selectedHistoryDetail.kategori_klien || "-"}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Jenis Kelamin</p>
                  <p className="text-sm font-semibold text-foreground">{selectedHistoryDetail.jenis_kelamin || "-"}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Nomor SK</p>
                  <p className="text-sm font-semibold text-foreground">{selectedHistoryDetail.nomor_sk || "-"}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Status Klien</p>
                  <p className="text-sm font-semibold text-foreground">{selectedHistoryDetail.status_klien || "-"}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Lokasi Bimbingan</p>
                  <p className="text-sm font-semibold text-foreground">{selectedHistoryDetail.tempat_bimbingan || "-"}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">No. HP Klien</p>
                  <p className="text-sm font-semibold text-foreground">{selectedHistoryDetail.nomor_hp_klien || "-"}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">No. HP Penjamin</p>
                  <p className="text-sm font-semibold text-foreground">{selectedHistoryDetail.nomor_hp_penjamin || "-"}</p>
                </div>
                <div className="space-y-1 sm:col-span-2">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Nama Pembimbing Kemasyarakatan (PK)</p>
                  <p className="text-sm font-semibold text-foreground">{selectedHistoryDetail.nama_pk || "-"}</p>
                </div>
                <div className="space-y-1 sm:col-span-2">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Alamat Domisili</p>
                  <p className="text-sm text-foreground bg-muted/30 p-3 rounded-lg border border-border/50">{selectedHistoryDetail.alamat_domisili || "-"}</p>
                </div>
                <div className="space-y-1 sm:col-span-2">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Pertanyaan / Keluhan</p>
                  <p className="text-sm text-foreground bg-muted/30 p-3 rounded-lg border border-border/50 italic">
                    "{selectedHistoryDetail.pertanyaan_keluhan || "Tidak ada pertanyaan atau keluhan yang disampaikan."}"
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3 pt-4 border-t border-border">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Waktu Pengajuan Lapor:</span>
                  <span className="font-bold text-navy">{formatDateTimeValue(selectedHistoryDetail.report_date)}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Waktu Disetujui (ACC):</span>
                  <span className="font-bold text-emerald-600">{formatDateTimeValue(selectedHistoryDetail.acc_date)}</span>
                </div>
              </div>
            </div>

            <div className="bg-muted/10 px-6 py-4 flex justify-end gap-3 border-t border-border">
              <button
                onClick={() => setSelectedHistoryDetail(null)}
                className="rounded-xl bg-navy px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-navy/20 transition hover:bg-navy-light active:scale-95"
              >
                Tutup Detail
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Histori Wajib Lapor Dialog */}
      {selectedKlienForHistory && (
        <div
          className="fixed inset-0 z-[101] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={() => setSelectedKlienForHistory(null)}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-2xl bg-card shadow-2xl ring-1 ring-navy/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between bg-muted/30 p-5">
              <div>
                <h3 className="text-lg font-bold text-foreground">
                  Histori Wajib Lapor
                </h3>
                <p className="text-xs text-muted-foreground">
                  Klien: {selectedKlienForHistory.nama} (
                  {selectedKlienForHistory.nomorSk})
                </p>
              </div>
              <button
                onClick={() => setSelectedKlienForHistory(null)}
                className="rounded-lg p-2 hover:bg-muted/80 transition-colors"
              >
                <X size={20} className="text-muted-foreground" />
              </button>
            </div>
            <div className="h-px w-full bg-border/40" />

            <div className="max-h-[60vh] overflow-y-auto p-0">
              {historyLoading ? (
                <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
                  <div className="h-8 w-8 animate-spin rounded-full border-2 border-navy border-t-transparent mb-3" />
                  <p className="text-sm font-medium">Memuat histori...</p>
                </div>
              ) : history.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
                  <FileText size={48} className="mb-3 opacity-20" />
                  <p className="text-sm">
                    Belum ada histori wajib lapor yang disetujui.
                  </p>
                </div>
              ) : (
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-muted/30 text-xs uppercase text-muted-foreground">
                      <th className="px-6 py-4 text-left font-semibold">Ke-</th>
                      <th className="px-6 py-4 text-left font-semibold">
                        Tanggal Lapor
                      </th>
                      <th className="px-6 py-4 text-left font-semibold">
                        Tanggal ACC
                      </th>
                      <th className="px-6 py-4 text-right font-semibold">
                        Aksi
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/40">
                    {history.map((h, i) => (
                      <tr key={h.id} className="hover:bg-muted/10">
                        <td className="px-6 py-4 font-bold text-navy">
                          {history.length - i}
                        </td>
                        <td className="px-6 py-4 text-muted-foreground">
                          {formatDateToDmy(h.report_date)}
                        </td>
                        <td className="px-6 py-4 text-muted-foreground">
                          {formatDateToDmy(h.acc_date)}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => setSelectedHistoryDetail(h)}
                              className="group flex h-7 w-7 items-center justify-center rounded-lg border border-border bg-background shadow-sm transition-all hover:border-navy/30 hover:bg-navy/5"
                              title="Lihat Detail Form"
                            >
                              <Eye
                                size={14}
                                className="text-muted-foreground transition-colors group-hover:text-navy"
                              />
                            </button>
                            <span className="inline-flex rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold uppercase text-emerald-600 ring-1 ring-inset ring-emerald-500/20">
                              ACCEPTED
                            </span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>

            <div className="h-px w-full bg-border/40" />
            <div className="bg-muted/20 p-5">
              <div className="flex items-center justify-between rounded-xl bg-background p-4 shadow-sm ring-1 ring-navy/5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-navy/10 text-navy font-bold">
                    {history.length}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground">
                      Total Rekapitulasi
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Jumlah wajib lapor yang telah diselesaikan.
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedKlienForHistory(null)}
                  className="rounded-xl bg-navy px-5 py-2 text-sm font-bold text-primary-foreground shadow-sm transition hover:bg-navy/90"
                >
                  Tutup Tampilan
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default KlienPage;
