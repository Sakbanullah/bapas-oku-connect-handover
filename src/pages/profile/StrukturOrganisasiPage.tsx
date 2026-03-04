import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import ProfileHero from "./ProfileHero";

const StrukturOrganisasiPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <ProfileHero title="Struktur Organisasi" />

      <main className="py-10">
        <div className="container mx-auto px-4 max-w-6xl">
          <section className="space-y-4">
            <div className="bg-card border border-border rounded-xl shadow-sm p-3">
              <img
                src="/img/StrukturOrganisasi/Struktur organisasi Bapas PK_pages-to-jpg-0001.jpeg"
                alt="Struktur Organisasi Bapas PK"
                className="w-full rounded-lg"
              />
            </div>

            <div className="bg-card border border-border rounded-xl shadow-sm p-3">
              <img
                src="/img/StrukturOrganisasi/_STRUKTUR ORGANISASI urusan tata usaha_pages-to-jpg-0001.jpg"
                alt="Struktur Organisasi Urusan Tata Usaha"
                className="w-full rounded-lg"
              />
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default StrukturOrganisasiPage;
