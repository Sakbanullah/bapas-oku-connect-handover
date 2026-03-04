import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import ProfileHero from "./ProfileHero";

const SejarahSingkatPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <ProfileHero title="Sejarah Singkat" />

      <main className="py-10">
        <div className="container mx-auto px-4 max-w-5xl">
          <section className="bg-card border border-border rounded-xl shadow-sm p-5 md:p-7 space-y-3">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
              Sejarah BAPAS Kelas II OKU Induk
            </h2>
            <p className="text-muted-foreground leading-7">
              Balai Pemasyarakatan Kelas II OKU Induk dibentuk untuk
              memperkuat fungsi pembimbingan kemasyarakatan di wilayah kerja
              Kabupaten Ogan Komering Ulu dan sekitarnya. Seiring perkembangan
              sistem pemasyarakatan, peran Bapas semakin strategis dalam
              mendukung pemulihan, pembinaan, dan reintegrasi sosial klien
              pemasyarakatan.
            </p>
            <p className="text-muted-foreground leading-7">
              Hingga saat ini, Bapas Kelas II OKU Induk terus berbenah dalam
              peningkatan kualitas layanan, pemanfaatan teknologi informasi,
              serta penguatan kolaborasi dengan pemerintah daerah, aparat
              penegak hukum, dan elemen masyarakat.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default SejarahSingkatPage;
