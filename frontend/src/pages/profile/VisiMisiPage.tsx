import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import ProfileHero from "./ProfileHero";

const VisiMisiPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <ProfileHero title="Visi dan Misi" />

      <main className="py-10">
        <div className="container mx-auto px-4 max-w-5xl">
          <section className="bg-card border border-border rounded-xl shadow-sm p-5 md:p-7 space-y-4">
            <div>
              <h2 className="text-xl md:text-2xl font-semibold text-foreground mb-1.5">Visi</h2>
              <p className="text-muted-foreground leading-7 text-justify">
                Terwujudnya pelayanan pemasyarakatan yang profesional,
                akuntabel, dan berorientasi pada pembinaan serta reintegrasi
                sosial.
              </p>
            </div>

            <div>
              <h2 className="text-xl md:text-2xl font-semibold text-foreground mb-1.5">Misi</h2>
              <ul className="list-disc pl-5 text-muted-foreground leading-7 space-y-0.5 text-justify">
                <li>Memberikan pelayanan bimbingan kemasyarakatan yang berkualitas.</li>
                <li>Meningkatkan pendampingan klien secara humanis dan terukur.</li>
                <li>Menguatkan koordinasi lintas sektor dalam proses reintegrasi sosial.</li>
                <li>Membangun budaya kerja yang berintegritas dan responsif.</li>
              </ul>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default VisiMisiPage;
