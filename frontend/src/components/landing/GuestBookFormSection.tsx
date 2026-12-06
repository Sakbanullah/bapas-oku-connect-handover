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

const keperluanOptions = [
  "Registrasi Klien Bebas",
  "Wajib Lapor",
  "Konsultasi Litmas (Penjamin)",
  "Lainnya",
];

const programOptions = ["PB", "CB", "CMB", "PiB", "AKOT", "Lainnya"];

const GuestBookFormSection = () => {
  const [pegawaiOptions, setPegawaiOptions] = useState<PegawaiItem[]>([]);
  const [pegawaiLoading, setPegawaiLoading] = useState(false);
  const [pegawaiError, setPegawaiError] = useState<string | null>(null);
  const [selectedKeperluan, setSelectedKeperluan] = useState("");
  const [selectedProgram, setSelectedProgram] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    let mounted = true;
    setPegawaiLoading(true);
    setPegawaiError(null);

    apiClient
      .get<PegawaiItem[]>("/api/pegawai")
      .then((response) => {
        if (!mounted) {
          return;
        }
        setPegawaiOptions(response.data);
      })
      .catch((error) => {
        if (!mounted) {
          return;
        }
        setPegawaiError("Gagal memuat daftar petugas, silakan isi manual.");
        console.error("Gagal mengambil pegawai:", error);
      })
      .finally(() => {
        if (!mounted) {
          return;
        }
        setPegawaiLoading(false);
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

    if (selectedKeperluan === "Lainnya" && !String(data.keperluan_lainnya || "").trim()) {
      toast({
        title: "Keperluan lainnya wajib diisi",
        description: "Silakan isi detail keperluan saat memilih opsi Lainnya.",
        variant: "destructive",
      });
      return;
    }

    if (selectedProgram === "Lainnya" && !String(data.program_lainnya || "").trim()) {
      toast({
        title: "Program lainnya wajib diisi",
        description: "Silakan isi detail program saat memilih opsi Lainnya.",
        variant: "destructive",
      });
      return;
    }

    setSubmitting(true);
    try {
      await apiClient.post("/api/buku-tamu", data);
      toast({
        title: "Buku tamu berhasil dikirim",
        description: "Terima kasih, data kunjungan Anda sudah tercatat.",
      });
      form.reset();
      setTimeout(() => {
        window.location.assign(HOME_URL);
      }, 600);
    } catch (error) {
      toast({
        title: "Gagal mengirim buku tamu",
        description: "Terjadi kesalahan saat mengirim data. Silakan coba lagi.",
        variant: "destructive",
      });
      console.error("Gagal submit buku tamu:", error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="buku-tamu" className="py-20 bg-gradient-to-b from-background via-background to-navy-dark">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-10">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-muted-foreground">Form Buku Tamu</p>
          <h2 className="text-3xl font-bold text-foreground mt-4">DAFTAR TAMU BAPAS OKU INDUK</h2>
          <p className="text-muted-foreground mt-2">
            Silakan isi data kunjungan Anda dengan lengkap untuk kebutuhan pelayanan dan pencatatan tamu.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-8 bg-card rounded-3xl p-8 md:p-10 shadow-2xl border border-border max-w-4xl mx-auto"
        >
          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold text-foreground">Data Pengunjung</h3>
              <span className="text-xs uppercase text-muted-foreground tracking-[0.2em]">Wajib diisi *</span>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="space-y-2 text-sm text-foreground">
              <span>Nama Lengkap*</span>
              <input type="text" name="nama_lengkap" required className={fieldClass} placeholder="Masukkan nama lengkap" />
            </label>
            <label className="space-y-2 text-sm text-foreground">
              <span>No. Handphone*</span>
              <input type="tel" name="no_handphone" required className={fieldClass} placeholder="08xxxxxxxxxx" />
            </label>
          </div>

          <label className="space-y-2 text-sm text-foreground block">
            <span>Alamat*</span>
            <textarea name="alamat" required rows={3} className={fieldClass} placeholder="Masukkan alamat lengkap" />
          </label>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="space-y-2 text-sm text-foreground">
              <span>Keperluan*</span>
              <select
                name="keperluan"
                required
                value={selectedKeperluan}
                onChange={(event) => setSelectedKeperluan(event.target.value)}
                className={selectClass}
              >
                <option value="">Pilih keperluan</option>
                {keperluanOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-2 text-sm text-foreground">
              <span>Program*</span>
              <select
                name="program"
                required
                value={selectedProgram}
                onChange={(event) => setSelectedProgram(event.target.value)}
                className={selectClass}
              >
                <option value="">Pilih program</option>
                {programOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {(selectedKeperluan === "Lainnya" || selectedProgram === "Lainnya") && (
            <div className="grid gap-4 md:grid-cols-2">
              {selectedKeperluan === "Lainnya" && (
                <label className="space-y-2 text-sm text-foreground">
                  <span>Keperluan Lainnya*</span>
                  <input
                    type="text"
                    name="keperluan_lainnya"
                    required
                    className={fieldClass}
                    placeholder="Tulis keperluan secara manual"
                  />
                </label>
              )}
              {selectedProgram === "Lainnya" && (
                <label className="space-y-2 text-sm text-foreground">
                  <span>Program Lainnya*</span>
                  <input
                    type="text"
                    name="program_lainnya"
                    required
                    className={fieldClass}
                    placeholder="Tulis program secara manual"
                  />
                </label>
              )}
            </div>
          )}

          <label className="space-y-2 text-sm text-foreground block">
            <span>Nama Petugas (PK atau pegawai lainnya)*</span>
            {pegawaiOptions.length > 0 ? (
              <select name="nama_petugas" required disabled={pegawaiLoading} className={selectClass}>
                <option value="">
                  {pegawaiLoading ? "Memuat daftar petugas..." : "Pilih nama petugas"}
                </option>
                {pegawaiOptions.map((pegawai) => (
                  <option key={pegawai.id} value={pegawai.nama}>
                    {pegawai.nama}
                    {pegawai.jabatan ? ` (${pegawai.jabatan})` : ""}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                name="nama_petugas"
                required
                className={fieldClass}
                placeholder="Masukkan nama petugas"
              />
            )}
            {pegawaiError && <p className="text-xs text-red-500">{pegawaiError}</p>}
          </label>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center rounded-full bg-navy px-8 py-3 text-sm font-semibold text-primary-foreground shadow-lg transition hover:bg-navy-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/80 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {submitting ? "Mengirim..." : "Kirim Buku Tamu"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default GuestBookFormSection;
