import Footer from "@/components/landing/Footer";
import Navbar from "@/components/landing/Navbar";
import RegistrationFormSection from "@/components/landing/RegistrationFormSection";

const RegistrationPage = () => (
  <div className="bg-background min-h-screen">
    <Navbar />
    <main className="pt-24">
      <RegistrationFormSection />
    </main>
    <Footer />
  </div>
);

export default RegistrationPage;
