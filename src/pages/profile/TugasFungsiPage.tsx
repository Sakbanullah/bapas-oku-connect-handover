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
              Tugas Lembaga Layanan Pendidikan Tinggi Wilayah II
            </h2>
            <p className="text-foreground/90 text-lg leading-9">
              Peraturan Menteri Pendidikan, Kebudayaan, Riset, dan Teknologi
              Republik Indonesia Nomor 35 Tahun 2021 tentang Organisasi dan Tata
              Kerja Lembaga Layanan Pendidikan Tinggi pasal 3 menyebutkan
              Lembaga Layanan Pendidikan Tinggi sebagaimana dimaksud dalam Pasal
              2 mempunyai tugas melaksanakan fasilitasi peningkatan mutu
              penyelenggaraan pendidikan tinggi.
            </p>

            <h2 className="text-3xl md:text-5xl font-bold leading-tight pt-2">
              Fungsi Lembaga Layanan Pendidikan Tinggi Wilayah II
            </h2>
            <p className="text-foreground/90 text-lg leading-9">
              Berdasarkan Peraturan Menteri Pendidikan, Kebudayaan, Riset, dan
              Teknologi Republik Indonesia Nomor 35 Tahun 2021 tentang Organisasi
              dan Tata Kerja Lembaga Layanan Pendidikan Tinggi pasal 4 menegaskan
              bahwa dalam melaksanakan tugas sebagaimana dimaksud dalam Pasal 3,
              Lembaga Layanan Pendidikan Tinggi menyelenggarakan fungsi:
            </p>

            <ol className="list-[lower-alpha] pl-8 text-foreground/90 text-lg leading-9 space-y-0.5">
              <li>pelaksanaan pemetaan mutu pendidikan tinggi;</li>
              <li>
                pelaksanaan fasilitasi peningkatan mutu penyelenggaraan
                pendidikan tinggi;
              </li>
              <li>
                pelaksanaan fasilitasi peningkatan mutu pengelolaan perguruan
                tinggi;
              </li>
              <li>
                pelaksanaan fasilitasi kesiapan perguruan tinggi dalam penjaminan
                mutu eksternal;
              </li>
              <li>
                pelaksanaan fasilitasi penilaian angka kredit pendidik dan tenaga
                kependidikan perguruan tinggi;
              </li>
              <li>
                pelaksanaan fasilitasi pendirian perguruan tinggi dan pembentukan
                program studi;
              </li>
              <li>pelaksanaan kerja sama;</li>
              <li>pengelolaan data dan informasi perguruan tinggi;</li>
              <li>
                pelaksanaan evaluasi dan pelaporan fasilitasi peningkatan mutu
                perguruan tinggi; dan
              </li>
              <li>pelaksanaan administrasi.</li>
            </ol>
          </section>

          <section className="rounded-xl bg-navy-dark p-5 md:p-7 text-white">
            <h2 className="text-2xl font-bold flex items-center gap-3 mb-3">
              <MapPin size={22} className="text-gold" />
              Wilayah Kerja
            </h2>
            <p className="text-white/90 leading-8 text-lg text-justify">
              Wilayah kerja Bapas Kelas II OKU Induk meliputi Kabupaten Ogan
              Komering Ulu (OKU), Kabupaten OKU Timur, dan Kabupaten OKU
              Selatan yang berada di Provinsi Sumatera Selatan. Kantor berlokasi
              di Kota Baturaja sebagai ibu kota Kabupaten OKU.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default TugasFungsiPage;
