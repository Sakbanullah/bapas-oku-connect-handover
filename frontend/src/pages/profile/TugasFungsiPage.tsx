import { MapPin } from "lucide-react";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import ProfileHero from "./ProfileHero";

const TugasFungsiPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <ProfileHero title="Tugas dan Fungsi" />

      <main className="py-10">
        <div className="container mx-auto px-4 max-w-6xl space-y-6">
          <section className="space-y-4 text-foreground">
            <h2 className="text-3xl md:text-5xl font-bold leading-tight">
              Tugas Bapas Kelas II OKU Induk
            </h2>
            <p className="text-foreground/90 text-lg leading-9 text-justify">
              Melaksanakan pembimbingan kemasyarakatan dan pengentasan anak
              sesuai dengan peraturan perundang-undangan yang berlaku.
            </p>

            <h2 className="text-3xl md:text-5xl font-bold leading-tight pt-2">
              Fungsi Bapas Kelas II OKU Induk
            </h2>
            <p className="text-foreground/90 text-lg leading-9 text-justify">
              Berdasarkan peraturan perundang-undangan yang mengatur tentang
              organisasi dan tata kerja di lingkungan Kementerian Imigrasi dan
              Pemasyarakatan, Balai Pemasyarakatan (Bapas) dalam melaksanakan
              tugasnya memiliki fungsi sebagaimana diatur dalam ketentuan yang
              berlaku. Dalam menjalankan tugas tersebut, Bapas menyelenggarakan
              fungsi pembimbingan, pengawasan, pendampingan, serta pelaksanaan
              penelitian kemasyarakatan terhadap klien pemasyarakatan sebagai
              bagian dari upaya pembinaan dan reintegrasi sosial ke masyarakat.
            </p>

            <ol className="list-[lower-alpha] pl-8 text-foreground/90 text-lg leading-9 space-y-0.5 text-justify">
              <li>
                Melaksanakan penelitian kemasyarakatan (Litmas) untuk bahan
                peradilan dan pembinaan;
              </li>
              <li>
                Melakukan registrasi, bimbingan, dan pengawasan terhadap klien
                pemasyarakatan dewasa dan anak;
              </li>
              <li>
                Melakukan pendampingan, pembimbingan, dan pengawasan terhadap
                anak yang berhadapan dengan hukum (diversi);
              </li>
              <li>Melaksanakan urusan tata usaha dan rumah tangga Bapas.</li>
            </ol>
          </section>

          <section className="rounded-xl bg-navy-dark p-5 md:p-7 text-white">
            <h2 className="text-2xl font-bold flex items-center gap-3 mb-3">
              <MapPin size={22} className="text-gold" />
              Wilayah Kerja
            </h2>
            <p className="text-white/90 leading-8 text-lg text-justify">
              Wilayah kerja Bapas Kelas II OKU Induk meliputi Kabupaten Ogan
              Komering Ulu (OKU), Kabupaten OKU Timur, dan Kabupaten OKU Selatan
              yang berada di Provinsi Sumatera Selatan. Kantor berlokasi di Kota
              Baturaja sebagai ibu kota Kabupaten OKU.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default TugasFungsiPage;
