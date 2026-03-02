import { CheckCircle, MapPin } from "lucide-react";

const ProfileSection = () => (
  <section id="profil" className="py-20 bg-background">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl font-bold text-center text-foreground mb-12">Profil Instansi</h2>

      <div className="grid md:grid-cols-2 gap-12 items-start mb-16">
        <div className="rounded-xl overflow-hidden shadow-lg bg-navy/5 aspect-[4/3] flex items-center justify-center">
          <div className="text-center p-8">
            <div className="w-32 h-32 mx-auto rounded-full bg-navy/10 flex items-center justify-center mb-4">
              <span className="text-5xl font-bold text-navy">B</span>
            </div>
            <p className="text-muted-foreground text-sm">Gedung Bapas Kelas II OKU Induk</p>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold text-foreground mb-2">Tentang Kami</h3>
            <div className="space-y-4 text-muted-foreground leading-relaxed text-justify">
              <p>
                Balai Pemasyarakatan (Bapas) berperan penting dalam sistem
                peradilan dan pemasyarakatan di Indonesia. Sebagai lembaga
                yang melaksanakan pembimbingan dan pengawasan terhadap klien
                pemasyarakatan, Bapas tidak hanya berfokus pada aspek
                penegakan hukum, tetapi juga pada rehabilitasi dan reintegrasi
                sosial.
              </p>
              <p>
                Dengan pendekatan berbasis pemulihan dan pemberdayaan, Bapas
                berupaya menekan angka residivisme sekaligus membantu klien
                kembali ke masyarakat sebagai pribadi yang lebih baik, mandiri,
                dan produktif.
              </p>
              <p>
                Melalui program pembimbingan, pendampingan sosial, pelatihan
                keterampilan, serta pendekatan yang humanis, Bapas terus
                meningkatkan kualitas layanan pembinaan demi terwujudnya proses
                reintegrasi yang efektif dan masyarakat yang lebih aman serta
                sejahtera.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Tugas dan Fungsi */}
      <div className="grid md:grid-cols-2 gap-12 mb-16">
        <div className="bg-card rounded-xl p-8 shadow-md border border-border">
          <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
            <CheckCircle className="text-gold" size={24} /> Tugas
          </h3>
          <p className="text-muted-foreground leading-relaxed">
            Melaksanakan pembimbingan kemasyarakatan dan pengentasan anak sesuai dengan peraturan perundang-undangan yang berlaku.
          </p>
        </div>

        <div className="bg-card rounded-xl p-8 shadow-md border border-border">
          <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
            <CheckCircle className="text-gold" size={24} /> Fungsi
          </h3>
          <ul className="space-y-3">
            {[
              "Melaksanakan penelitian kemasyarakatan (Litmas) untuk bahan peradilan dan pembinaan.",
              "Melakukan registrasi, bimbingan, dan pengawasan terhadap klien pemasyarakatan dewasa dan anak.",
              "Melakukan pendampingan, pembimbingan, dan pengawasan terhadap anak yang berhadapan dengan hukum (diversi).",
              "Melaksanakan urusan tata usaha dan rumah tangga Bapas.",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-gold/20 text-gold flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">{i + 1}</span>
                <span className="text-muted-foreground text-sm leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Wilayah Kerja */}
      <div className="bg-navy rounded-xl p-8 text-primary-foreground">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <MapPin className="text-gold" size={24} /> Wilayah Kerja
        </h3>
        <p className="text-primary-foreground/80 leading-relaxed">
          Wilayah kerja Bapas Kelas II OKU Induk meliputi Kabupaten Ogan Komering Ulu (OKU), Kabupaten OKU Timur, dan Kabupaten OKU Selatan 
          yang berada di Provinsi Sumatera Selatan. Kantor berlokasi di Kota Baturaja sebagai ibu kota Kabupaten OKU.
        </p>
      </div>
    </div>
  </section>
);

export default ProfileSection;
