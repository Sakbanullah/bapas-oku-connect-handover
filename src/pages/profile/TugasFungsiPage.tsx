import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import ProfileHero from "./ProfileHero";

const TugasFungsiPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <ProfileHero title="Tugas dan Fungsi" />

      <main className="py-10">
        <div className="container mx-auto px-4 max-w-5xl">
          <section className="bg-card border border-border rounded-xl shadow-sm p-5 md:p-7 space-y-3">
            <p className="text-muted-foreground leading-7">
              Balai Pemasyarakatan memiliki tugas melaksanakan bimbingan
              kemasyarakatan kepada klien pemasyarakatan, meliputi penelitian
              kemasyarakatan, pendampingan, pembimbingan, pengawasan, serta
              koordinasi dengan instansi terkait.
            </p>

            <ul className="list-disc pl-5 text-muted-foreground leading-7 space-y-0.5">
              <li>Pelaksanaan penelitian kemasyarakatan (litmas).</li>
              <li>Pendampingan klien pada proses peradilan pidana.</li>
              <li>Pembimbingan klien selama masa pembinaan di masyarakat.</li>
              <li>Pengawasan pelaksanaan program reintegrasi sosial.</li>
              <li>Pelaporan dan evaluasi hasil pembimbingan secara berkala.</li>
            </ul>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default TugasFungsiPage;
