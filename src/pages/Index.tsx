import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import SurveyCarouselSection from "@/components/landing/SurveyCarouselSection";
import ServicesSection from "@/components/landing/ServicesSection";
import NewsSection from "@/components/landing/NewsSection";
import ProfileSection from "@/components/landing/ProfileSection";
import StatsSection from "@/components/landing/StatsSection";
import Footer from "@/components/landing/Footer";

const Index = () => {
  const [showToTop, setShowToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowToTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <SurveyCarouselSection />
      <ServicesSection />
      <NewsSection />
      <ProfileSection />
      <StatsSection />
      <Footer />

      {showToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Kembali ke atas"
          className="fixed bottom-6 right-6 z-50 h-11 w-11 rounded-full bg-navy text-white shadow-lg hover:bg-navy-light transition-colors flex items-center justify-center"
        >
          <ArrowUp size={20} />
        </button>
      )}
    </div>
  );
};

export default Index;
