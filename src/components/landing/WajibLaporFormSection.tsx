import { useState } from "react";
import type { FormEvent } from "react";
import { apiClient } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

const fieldClass =
  "w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-navy focus:ring-2 focus:ring-navy/30 transition";

const selectClass =
  "w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground focus:border-navy focus:ring-2 focus:ring-navy/30 transition";

const HOME_URL = "http://localhost:8080/";

const WajibLaporFormSection = () => {
  const [submitting, setSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setSubmitting(true);
    try {
      await apiClient.post("/api/wajib-lapor", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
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
            Silahkan lengkapi data wajib lapor anda di bawah ini.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-10 bg-card rounded-3xl p-8 md:p-10 shadow-2xl border border-border max-w-4xl mx-auto"
        >
          <div className="space-y-7">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-foreground">Data Wajib Lapor</h3>
                <span className="text-xs uppercase text-muted-foreground tracking-[0.2em]">Wajib diisi *</span>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="space-y-2 text-sm text-foreground">
                <span>Nama*</span>
                <input
                  type="text"
                  name="nama"
                  required
                  placeholder="Masukkan nama"
                  className={fieldClass}
                />
              </label>
              <label className="space-y-2 text-sm text-foreground">
                <span>Wilayah*</span>
                <input
                  type="text"
                  name="wilayah"
                  required
                  placeholder="Masukkan wilayah"
                  className={fieldClass}
                />
              </label>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="space-y-2 text-sm text-foreground">
                <span>Asal*</span>
                <select name="asal" required className={selectClass}>
                  <option value="">Pilih asal</option>
                  <option value="LAPAS KELAS II B MUARA DUA">LAPAS KELAS II B MUARA DUA</option>
                  <option value="LAPAS KELAS II B MURTAPURA">LAPAS KELAS II B MURTAPURA</option>
                  <option value="RUTAN KELAS II BATURAJA">RUTAN KELAS II BATURAJA</option>
                </select>
              </label>
              <label className="space-y-2 text-sm text-foreground">
                <span>No Telpon*</span>
                <input type="tel" name="no_tlpn" required className={fieldClass} />
              </label>
            </div>

            <label className="space-y-2 text-sm text-foreground block">
              <span>Tempat Tinggal*</span>
              <textarea
                name="tempat_tinggal"
                rows={3}
                required
                className={fieldClass}
                placeholder="Masukkan tempat tinggal"
              />
            </label>

            <label className="space-y-2 text-sm text-foreground block">
              <span>Kegiatan Hari Ini*</span>
              <textarea
                name="kegiatan_hari_ini"
                rows={4}
                required
                className={fieldClass}
                placeholder="Ceritakan kegiatan hari ini"
              />
            </label>

            <label className="space-y-2 text-sm text-foreground block">
              <span>Foto*</span>
              <input
                type="file"
                name="foto"
                accept="image/*"
                required
                className={fieldClass}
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
