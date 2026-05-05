import Footer from "@/components/landing/Footer";
import GuestBookFormSection from "@/components/landing/GuestBookFormSection";
import Navbar from "@/components/landing/Navbar";

const GuestBookPage = () => (
  <div className="bg-background min-h-screen">
    <Navbar />
    <main className="pt-24">
      <GuestBookFormSection />
    </main>
    <Footer />
  </div>
);

export default GuestBookPage;
