import Footer from "@/components/landing/Footer";
import Navbar from "@/components/landing/Navbar";
import WajibLaporFormSection from "@/components/landing/WajibLaporFormSection";

const WajibLaporPage = () => (
  <div className="bg-background min-h-screen">
    <Navbar />
    <main className="pt-24">
      <WajibLaporFormSection />
    </main>
    <Footer />
  </div>
);

export default WajibLaporPage;
