import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { apiClient } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

const fieldClass =
  "w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-navy focus:ring-2 focus:ring-navy/30 transition";

const selectClass =
  "w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground focus:border-navy focus:ring-2 focus:ring-navy/30 transition";

const fileClass =
  "w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground focus:border-navy focus:ring-2 focus:ring-navy/30 transition cursor-pointer";

type PegawaiItem = {
  id: number;
  nama: string;
  jabatan: string;
  kategori: string;
};

const HOME_URL = "http://localhost:8080/";

const statusPerkawinanOptions = [
  { value: "BELUM KAWIN", label: "Belum Kawin" },
  { value: "KAWIN", label: "Kawin" },
  { value: "CERAI HIDUP", label: "Cerai Hidup" },
  { value: "CERAI MATI", label: "Cerai Mati" },
];

const RegistrationFormSection = () => {
  const [pkOptions, setPkOptions] = useState<PegawaiItem[]>([]);
  const [pkLoading, setPkLoading] = useState(false);
  const [pkError, setPkError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    let mounted = true;
    setPkLoading(true);
    setPkError(null);

    apiClient
      .get<PegawaiItem[]>("/api/pegawai")
      .then((response) => {
        if (!mounted) {
          return;
        }
        const filtered = response.data.filter((pegawai) =>
          pegawai.jabatan?.toLowerCase().includes("pk"),
        );
        setPkOptions(filtered);
      })
      .catch((error) => {
        if (!mounted) {
          return;
        }
        setPkError("Gagal memuat daftar PK, silakan coba lagi.");
        console.error("Gagal mengambil pegawai PK:", error);
      })
      .finally(() => {
        if (!mounted) {
          return;
        }
        setPkLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setSubmitting(true);
    try {
      await apiClient.post("/api/registrasi-klien", formData);
      toast({
        title: "Registrasi terkirim",
        description: "Tim pembimbingan akan segera menghubungi Anda.",
      });
      form.reset();
      setTimeout(() => {
        window.location.assign(HOME_URL);
      }, 600);
    } catch (error) {
      toast({
        title: "Gagal mengirim registrasi",
        description:
          "Terjadi kesalahan saat mengirim data. Silakan coba lagi atau hubungi admin.",
        variant: "destructive",
      });
      console.error("Gagal submit registrasi:", error);
    } finally {
      setSubmitting(false);
    }
  };

  const fileFields = [
    {
      name: "foto_tampak_depan",
      label: "Upload Foto Tampak Depan*",
      helper: "Format .jpg. Maks 5 MB.",
      required: true,
    },
    {
      name: "foto_tampak_kanan",
      label: "Upload Foto Tampak Kanan*",
      helper: "Format .jpg. Maks 5 MB.",
      required: true,
    },
    {
      name: "foto_tampak_kiri",
      label: "Upload Foto Tampak Kiri*",
      helper: "Format .jpg. Maks 5 MB.",
      required: true,
    },
    {
      name: "foto_ciri_khusus",
      label: "Upload Foto Ciri Khusus",
      helper: "Format .jpg. Maks 5 MB. Contoh: ada tato di tangan kiri (tato kuda).",
      required: false,
    },
    {
      name: "foto_cacat_tubuh",
      label: "Upload Foto Cacat Tubuh",
      helper: "Format .jpg. Maks 5 MB.",
      required: false,
    },
  ];

  return (
    <section id="registrasi-klien" className="py-20 bg-gradient-to-b from-background via-background to-navy-dark">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto text-center mb-10">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-muted-foreground">Form Registrasi</p>
          <h2 className="text-3xl font-bold text-foreground mt-4">Registrasi Klien Online</h2>
          <p className="text-muted-foreground mt-2">
            Kirimkan informasi lengkap agar tim pembimbingan kemasyarakatan dapat segera memproses kebutuhan klien.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-10 bg-card rounded-3xl p-8 md:p-10 shadow-2xl border border-border max-w-6xl mx-auto"
        >
          <div className="space-y-7">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-foreground">Data Umum</h3>
                <span className="text-xs uppercase text-muted-foreground tracking-[0.2em]">Wajib diisi *</span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">Lengkapi data identitas dan kontak klien.</p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <label className="space-y-2 text-sm text-foreground">
                <span>Email*</span>
                <input type="email" name="email" required placeholder="nama@contoh.com" className={fieldClass} />
              </label>
              <label className="space-y-2 text-sm text-foreground">
                <span>Tanggal Diterima*</span>
                <input type="date" name="tanggal_diterima" required className={fieldClass} />
              </label>
              <label className="space-y-2 text-sm text-foreground">
                <span>Nama Lengkap Klien*</span>
                <input
                  type="text"
                  name="nama_lengkap"
                  required
                  placeholder="Nama lengkap"
                  className={fieldClass}
                />
              </label>
            </div>
          </div>

          <div className="space-y-7">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold text-foreground">Identitas dan Keluarga</h3>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <label className="space-y-2 text-sm text-foreground">
                <span>Residivis*</span>
                <select name="residivis" required className={selectClass}>
                  <option value="">Pilih</option>
                  <option value="YA">YA</option>
                  <option value="TIDAK">TIDAK</option>
                </select>
              </label>
              <label className="space-y-2 text-sm text-foreground">
                <span>Tempat Lahir*</span>
                <input type="text" name="tempat_lahir" required className={fieldClass} />
              </label>
              <label className="space-y-2 text-sm text-foreground">
                <span>Tanggal Lahir*</span>
                <input type="date" name="tanggal_lahir" required className={fieldClass} />
              </label>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <label className="space-y-2 text-sm text-foreground">
                <span>Pendidikan*</span>
                <input type="text" name="pendidikan" required className={fieldClass} />
              </label>
              <label className="space-y-2 text-sm text-foreground">
                <span>Pekerjaan Semula*</span>
                <input type="text" name="pekerjaan_semula" required className={fieldClass} />
              </label>
              <label className="space-y-2 text-sm text-foreground">
                <span>Kategori Klien*</span>
                <select name="kategori_klien" required className={selectClass}>
                  <option value="">Pilih</option>
                  <option value="DEWASA">DEWASA</option>
                  <option value="ANAK">ANAK</option>
                </select>
              </label>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <label className="space-y-2 text-sm text-foreground">
                <span>Status Perkawinan*</span>
                <select name="status_perkawinan" required className={selectClass}>
                  <option value="">Pilih</option>
                  {statusPerkawinanOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="space-y-2 text-sm text-foreground">
                <span>Kewarganegaraan*</span>
                <input type="text" name="kewarganegaraan" required className={fieldClass} />
              </label>
              <label className="space-y-2 text-sm text-foreground">
                <span>Pekerjaan Terakhir*</span>
                <input type="text" name="pekerjaan_terakhir" required className={fieldClass} />
              </label>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="space-y-2 text-sm text-foreground">
                <span>Tinggi Badan*</span>
                <input type="text" name="tinggi_badan" placeholder="Contoh: 170 cm" required className={fieldClass} />
              </label>
              <label className="space-y-2 text-sm text-foreground">
                <span>Berat Badan*</span>
                <input type="text" name="berat_badan" placeholder="Contoh: 65 kg" required className={fieldClass} />
              </label>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="space-y-2 text-sm text-foreground">
                <span>Jenis Kelamin*</span>
                <select name="jenis_kelamin" required className={selectClass}>
                  <option value="">Pilih</option>
                  <option value="LAKI-LAKI">LAKI-LAKI</option>
                  <option value="PEREMPUAN">PEREMPUAN</option>
                </select>
              </label>
              <label className="space-y-2 text-sm text-foreground">
                <span>Agama*</span>
                <select name="agama" required className={selectClass}>
                  <option value="">Pilih</option>
                  <option value="ISLAM">Islam</option>
                  <option value="KRISTEN_PROTESTAN">Kristen Protestan</option>
                  <option value="KATOLIK">Katolik</option>
                  <option value="HINDU">Hindu</option>
                  <option value="BUDHA">Budha</option>
                </select>
              </label>
            </div>

            <div className="grid gap-4">
              <label className="space-y-2 text-sm text-foreground">
                <span>Alamat Lengkap*</span>
                <textarea name="alamat_lengkap" required className={fieldClass} rows={3} />
              </label>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="space-y-2 text-sm text-foreground">
                <span>Nomor HP Klien*</span>
                <input type="tel" name="nomor_hp_klien" required className={fieldClass} />
              </label>
              <label className="space-y-2 text-sm text-foreground">
                <span>Nama Ayah*</span>
                <input type="text" name="nama_ayah" required className={fieldClass} />
              </label>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <label className="space-y-2 text-sm text-foreground">
                <span>Tanggal Lahir Ayah*</span>
                <input type="date" name="tanggal_lahir_ayah" required className={fieldClass} />
              </label>
              <label className="space-y-2 text-sm text-foreground">
                <span>Pekerjaan Ayah*</span>
                <input type="text" name="pekerjaan_ayah" required className={fieldClass} />
              </label>
              <label className="space-y-2 text-sm text-foreground">
                <span>Tempat Tinggal Ayah*</span>
                <input type="text" name="tempat_tinggal_ayah" required className={fieldClass} />
              </label>
            </div>

            <div className="grid gap-4 md:grid-cols-4">
              <label className="space-y-2 text-sm text-foreground">
                <span>Nama Ibu*</span>
                <input type="text" name="nama_ibu" required className={fieldClass} />
              </label>
              <label className="space-y-2 text-sm text-foreground">
                <span>Tanggal Lahir Ibu*</span>
                <input type="date" name="tanggal_lahir_ibu" required className={fieldClass} />
              </label>
              <label className="space-y-2 text-sm text-foreground">
                <span>Pekerjaan Ibu*</span>
                <input type="text" name="pekerjaan_ibu" required className={fieldClass} />
              </label>
              <label className="space-y-2 text-sm text-foreground">
                <span>Tempat Tinggal Ibu*</span>
                <input type="text" name="tempat_tinggal_ibu" required className={fieldClass} />
              </label>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <label className="space-y-2 text-sm text-foreground">
                <span>Nama Istri / Suami*</span>
                <input type="text" name="nama_pasangan" required className={fieldClass} />
              </label>
              <label className="space-y-2 text-sm text-foreground">
                <span>Tanggal Lahir Istri / Suami*</span>
                <input type="date" name="tanggal_lahir_pasangan" required className={fieldClass} />
              </label>
              <label className="space-y-2 text-sm text-foreground">
                <span>Asal Istri / Suami*</span>
                <input type="text" name="asal_pasangan" required className={fieldClass} />
              </label>
            </div>

            <div className="grid gap-4">
              <label className="space-y-2 text-sm text-foreground">
                <span>Nama Anak-anak*</span>
                <textarea name="nama_anak" required className={fieldClass} rows={3} />
              </label>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="space-y-2 text-sm text-foreground">
                <span>Nomor HP Penjamin/Keluarga*</span>
                <input type="tel" name="nomor_hp_penjamin" required className={fieldClass} />
              </label>
              <label className="space-y-2 text-sm text-foreground">
                <span>Nomor Register</span>
                <input type="text" name="nomor_register" className={fieldClass} />
              </label>
            </div>
          </div>

          <div className="space-y-7">
            <div>
              <h3 className="text-xl font-semibold text-foreground">Detail Pembimbingan</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Catat nomor SK, perkara, dan status pembimbingan agar bagian administrasi cepat memproses.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <label className="space-y-2 text-sm text-foreground">
                <span>Nomor SK</span>
                <input type="text" name="nomor_sk" className={fieldClass} />
              </label>
              <label className="space-y-2 text-sm text-foreground">
                <span>Tanggal SK*</span>
                <input type="date" name="tanggal_sk" required className={fieldClass} />
              </label>
              <label className="space-y-2 text-sm text-foreground">
                <span>Perkara*</span>
                <input type="text" name="perkara" required className={fieldClass} />
              </label>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <label className="space-y-2 text-sm text-foreground">
                <span>Masa Pidana*</span>
                <input type="text" name="masa_pidana" required className={fieldClass} />
              </label>
              <label className="space-y-2 text-sm text-foreground">
                <span>Tanggal Ditahan*</span>
                <input type="date" name="tanggal_ditahan" required className={fieldClass} />
              </label>
              <label className="space-y-2 text-sm text-foreground">
                <span>2/3 MP*</span>
                <input type="text" name="dua_per_tiga_mp" required className={fieldClass} />
              </label>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <label className="space-y-2 text-sm text-foreground">
                <span>Ekspirasi*</span>
                <input type="date" name="ekspirasi" required className={fieldClass} />
              </label>
              <label className="space-y-2 text-sm text-foreground">
                <span>UPT Asal*</span>
                <select name="upt_asal" required className={selectClass}>
                  <option value="">Pilih</option>
                  <option value="LAPAS KELAS II B MUARA DUA">LAPAS KELAS II B MUARA DUA</option>
                  <option value="LAPAS KELAS II B MARTAPURA">LAPAS KELAS II B MARTAPURA</option>
                  <option value="RUTAN KELAS II BATURAJA">RUTAN KELAS II BATURAJA</option>
                </select>
              </label>
              <label className="space-y-2 text-sm text-foreground">
                <span>Masa Pembimbingan*</span>
                <select name="masa_pembimbingan" required className={selectClass}>
                  <option value="">Pilih</option>
                  <option value="AWAL">AWAL</option>
                  <option value="LANJUTAN">LANJUTAN</option>
                  <option value="PENGAKHIRAN">PENGAKHIRAN</option>
                </select>
              </label>
            </div>
          </div>

          <div className="space-y-7">
            <div>
              <h3 className="text-xl font-semibold text-foreground">Pembimbingan Lanjutan</h3>
              <p className="text-sm text-muted-foreground mt-1">Catat tanggal pembimbingan untuk tindak lanjut.</p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <label className="space-y-2 text-sm text-foreground">
                <span>Tanggal Pembimbingan Awal*</span>
                <input type="date" name="tanggal_pembimbingan_awal" required className={fieldClass} />
              </label>
              <label className="space-y-2 text-sm text-foreground">
                <span>Tanggal Pembimbingan Lanjutan*</span>
                <input type="date" name="tanggal_pembimbingan_lanjutan" required className={fieldClass} />
              </label>
              <label className="space-y-2 text-sm text-foreground">
                <span>Tanggal Pembimbingan Akhir*</span>
                <input type="date" name="tanggal_pembimbingan_akhir" required className={fieldClass} />
              </label>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="space-y-2 text-sm text-foreground">
                <span>Jenis Laporan*</span>
                <select name="jenis_laporan" required className={selectClass}>
                  <option value="">Pilih</option>
                  <option value="ASIMILAI">ASIMILAI</option>
                  <option value="ASMILIASI RUMAH">ASMILIASI RUMAH</option>
                  <option value="PB">PB</option>
                  <option value="CMB">CMB</option>
                  <option value="CB">CB</option>
                </select>
              </label>
              <label className="space-y-2 text-sm text-foreground">
                <span>Nama PK*</span>
                {pkOptions.length > 0 ? (
                  <select
                    name="nama_pk"
                    required
                    disabled={pkLoading}
                    className={selectClass}
                  >
                    <option value="">
                      {pkLoading ? "Memuat daftar PK..." : "Pilih nama PK"}
                    </option>
                    {pkOptions.map((pk) => (
                      <option key={pk.id} value={pk.nama}>
                        {pk.nama}
                        {pk.jabatan ? ` (${pk.jabatan})` : ""}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    type="text"
                    name="nama_pk"
                    required
                    className={fieldClass}
                    placeholder="Masukkan nama PK"
                  />
                )}
                {pkOptions.length === 0 && !pkLoading && (
                  <p className="text-xs text-muted-foreground">
                    Daftar PK belum tersedia, isi manual.
                  </p>
                )}
                {pkError && (
                  <p className="text-xs text-red-500">{pkError}</p>
                )}
              </label>
            </div>
          </div>

          <div className="space-y-7">
            <div>
              <h3 className="text-xl font-semibold text-foreground">Unggah Dokumentasi</h3>
              <p className="text-sm text-muted-foreground mt-1">Upload foto dengan format .jpg maksimal 5 MB.</p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {fileFields.map((field) => (
                <label key={field.name} className="space-y-2 text-sm text-foreground">
                  <span>{field.label}</span>
                  <input
                    type="file"
                    name={field.name}
                    accept=".jpg,.jpeg"
                    required={field.required}
                    className={fileClass}
                  />
                  <p className="text-xs text-muted-foreground">{field.helper}</p>
                </label>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <label className="space-y-2 text-sm text-foreground">
              <span>Keterangan Lain</span>
              <textarea
                name="keterangan_lain"
                rows={4}
                className={fieldClass}
                placeholder="Contoh: perlu pendampingan tambahan atau catatan khusus."
              />
            </label>
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center rounded-full bg-navy px-7 py-3 text-sm font-semibold text-primary-foreground shadow-lg transition hover:bg-navy-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/80 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {submitting ? "Mengirim..." : "Kirim Permintaan Registrasi"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
};

export default RegistrationFormSection;
