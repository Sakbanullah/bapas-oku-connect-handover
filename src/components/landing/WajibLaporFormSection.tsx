import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { apiClient } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

const fieldClass =
  "w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-navy focus:ring-2 focus:ring-navy/30 transition";

const selectClass =
  "w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground focus:border-navy focus:ring-2 focus:ring-navy/30 transition";

type PegawaiItem = {
  id: number;
  nama: string;
  jabatan: string;
};

const HOME_URL = "http://localhost:8080/";

const WajibLaporFormSection = () => {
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
        if (!mounted) return;
        const filtered = response.data.filter((pegawai) =>
          pegawai.jabatan?.toLowerCase().includes("pk")
        );
        setPkOptions(filtered);
      })
      .catch((error) => {
        if (!mounted) return;
        setPkError("Gagal memuat daftar PK, silakan coba lagi.");
        console.error("Gagal mengambil pegawai PK:", error);
      })
      .finally(() => {
        if (!mounted) return;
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
    const data = Object.fromEntries(formData.entries());

    setSubmitting(true);
    try {
      await apiClient.post("/api/wajib-lapor", data);
      toast({
        title: "Laporan terkirim",
        description: "Terima kasih telah melakukan wajib lapor tepat waktu.",
      });
      form.reset();
      setTimeout(() => {
        window.location.assign(HOME_URL);
      }, 1500);
    } catch (error) {
      toast({
        title: "Gagal mengirim laporan",
        description: "Terjadi kesalahan saat mengirim data. Silakan coba lagi.",
        variant: "destructive",
      });
      console.error("Gagal submit wajib lapor:", error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="wajib-lapor" className="py-20 bg-gradient-to-b from-background via-background to-navy-dark">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto text-center mb-10">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-muted-foreground">Form Wajib Lapor Online</p>
          <h2 className="text-3xl font-bold text-foreground mt-4">Wajib Lapor Klien</h2>
          <p className="text-muted-foreground mt-2">
            Silahkan lengkapi data bimbingan dan pengawasan anda di bawah ini.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-10 bg-card rounded-3xl p-8 md:p-10 shadow-2xl border border-border max-w-4xl mx-auto"
        >
          <div className="space-y-7">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-foreground">Identitas Klien</h3>
                <span className="text-xs uppercase text-muted-foreground tracking-[0.2em]">Wajib diisi *</span>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <label className="space-y-2 text-sm text-foreground">
                <span>Nama Lengkap Klien*</span>
                <input
                  type="text"
                  name="nama_lengkap"
                  required
                  placeholder="Nama Lengkap Klien"
                  className={fieldClass}
                />
              </label>
              <label className="space-y-2 text-sm text-foreground">
                <span>Kategori Klien*</span>
                <select name="kategori_klien" required className={selectClass}>
                  <option value="">Pilih Kategori</option>
                  <option value="BKD">BKD (Dewasa)</option>
                  <option value="BKA">BKA (Anak)</option>
                </select>
              </label>
              <label className="space-y-2 text-sm text-foreground">
                <span>Jenis Kelamin*</span>
                <select name="jenis_kelamin" required className={selectClass}>
                  <option value="">Pilih JK</option>
                  <option value="LAKI-LAKI">LAKI-LAKI</option>
                  <option value="PEREMPUAN">PEREMPUAN</option>
                </select>
              </label>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="space-y-2 text-sm text-foreground">
                <span>Nomor SK*</span>
                <input
                  type="text"
                  name="nomor_sk"
                  required
                  placeholder="Contoh: W11.PAS.PAS.12-PK.01.01.02-1234"
                  className={fieldClass}
                />
              </label>
              <label className="space-y-2 text-sm text-foreground">
                <span>Tempat Pelaksanaan Bimbingan*</span>
                <select name="tempat_bimbingan" required className={selectClass}>
                  <option value="">Pilih Tempat</option>
                  <option value="Bapas Kelas II OKU">Bapas Kelas II OKU</option>
                  <option value="Rumah Klien">Rumah Klien</option>
                  <option value="Secara Daring">Secara Daring</option>
                  <option value="Lainnya">Lainnya</option>
                </select>
              </label>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="space-y-2 text-sm text-foreground">
                <span>Status Klien*</span>
                <select name="status_klien" required className={selectClass}>
                  <option value="">Pilih Status</option>
                  <option value="Pembebasan Bersyarat (PB)">Pembebasan Bersyarat (PB)</option>
                  <option value="Cuti Bersyarat (CB)">Cuti Bersyarat (CB)</option>
                  <option value="Cuti Menjelang Bebas (CMB)">Cuti Menjelang Bebas (CMB)</option>
                  <option value="Asimilasi Rumah (ASRUM)">Asimilasi Rumah (ASRUM)</option>
                  <option value="Asimilasi Kerja Sosial (ASK)">Asimilasi Kerja Sosial (ASK)</option>
                  <option value="Lainnya">Lainnya</option>
                </select>
              </label>
              <label className="space-y-2 text-sm text-foreground">
                <span>Nomor Telepon Klien*</span>
                <input type="tel" name="nomor_hp_klien" required className={fieldClass} />
              </label>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="space-y-2 text-sm text-foreground">
                <span>Nomor Telepon Penjamin / Keluarga Klien*</span>
                <input type="tel" name="nomor_hp_penjamin" required className={fieldClass} />
              </label>
              <label className="space-y-2 text-sm text-foreground">
                <span>Nama Pembimbing Kemasyarakatan (PK)*</span>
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
              </label>
            </div>

            <label className="space-y-2 text-sm text-foreground block">
              <span>Alamat Domisili Klien</span>
              <textarea name="alamat_domisili" rows={3} className={fieldClass} placeholder="Alamat lengkap saat ini" />
            </label>

            <label className="space-y-2 text-sm text-foreground block">
              <span>Apakah ada yang ini di tanyakan atau di sampaikan kepada Pembimbing Kemasyarakatan ?</span>
              <textarea
                name="pertanyaan_keluhan"
                rows={4}
                className={fieldClass}
                placeholder="Silahkan sampaikan pertanyaan atau keluhan anda terkait masalah yang anda alami akhir-akhir ini."
              />
            </label>

            <div className="flex justify-end pt-4">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center rounded-full bg-navy px-8 py-3 text-sm font-semibold text-primary-foreground shadow-lg transition hover:bg-navy-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/80 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {submitting ? "Mengirim..." : "Kirim Wajib Lapor"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
};

export default WajibLaporFormSection;
