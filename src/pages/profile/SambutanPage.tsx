import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import ProfileHero from "./ProfileHero";

const SambutanPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <ProfileHero title="Sambutan" />

      <main className="py-10">
        <div className="container mx-auto px-4 max-w-7xl">
          <section className="rounded-xl bg-muted/40 p-5 md:p-8 lg:p-10">
            <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-8 leading-tight">
              Sambutan Kepala BAPAS Kelas II OKU Induk
            </h2>

            <div className="grid lg:grid-cols-[330px_1fr] gap-8 items-start">
              <div>
                <img
                  src="/img/Sambutan/pakteja.png"
                  alt="R. TEJA ISKANDAR"
                  className="w-full max-w-[300px] object-contain"
                />
                <p className="mt-3 text-xl md:text-2xl font-bold italic text-foreground leading-tight">
                  R.TEJA ISKANDAR, A.Md. I.P., S.H
                </p>
                <p className="text-lg italic text-muted-foreground leading-tight">
                  (Kepala BAPAS Kelas II OKU Induk)
                </p>
              </div>

              <div className="text-base md:text-lg leading-7 md:leading-8 text-foreground/95 space-y-4 text-justify">
                <p className="italic text-muted-foreground">
                  Assalamu'alaikum Warahmatullahi Wabarakatuh,
                </p>

                <p>
                  <strong>
                    Selamat datang di website BAPAS Kelas II OKU Induk.
                  </strong>
                  Website ini kami hadirkan sebagai media informasi dan
                  komunikasi publik yang terbuka, cepat, dan mudah diakses oleh
                  masyarakat.
                </p>

                <p>
                  Kami mengucapkan terima kasih atas kunjungan Anda. Dukungan,
                  perhatian, dan partisipasi masyarakat menjadi penyemangat bagi
                  kami untuk terus meningkatkan kualitas layanan bimbingan
                  kemasyarakatan, pendampingan, serta pembinaan klien
                  pemasyarakatan secara profesional dan humanis.
                </p>

                <p>
                  Melalui website ini, kami berharap seluruh informasi terkait
                  program, kegiatan, dan pelayanan BAPAS Kelas II OKU Induk
                  dapat tersampaikan dengan baik serta memberi manfaat nyata
                  bagi masyarakat.
                </p>
              </div>
            </div>

            <div className="mt-7 border-t border-border pt-5 text-base md:text-lg leading-7 md:leading-8 text-foreground/95 space-y-4 text-justify">
              <p>
                Berdasarkan tugas dan fungsi Balai Pemasyarakatan, kami terus
                berupaya memberikan pelayanan pembimbingan kemasyarakatan yang
                akuntabel, cepat, dan berorientasi pada kebutuhan masyarakat.
                Melalui website ini, kami juga menyediakan informasi kegiatan,
                program pembinaan, serta layanan publik agar mudah diakses oleh
                seluruh lapisan masyarakat.
              </p>
              <p>
                Akhir kata, kami menyadari masih banyak hal yang perlu
                disempurnakan. Kritik dan saran yang membangun sangat kami
                harapkan demi peningkatan kualitas layanan BAPAS Kelas II OKU
                Induk.
              </p>
              <p className="italic text-muted-foreground">
                Wassalamu'alaikum Warahmatullahi Wabarakatuh.
              </p>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default SambutanPage;
