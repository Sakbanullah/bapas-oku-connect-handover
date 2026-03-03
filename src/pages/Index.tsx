import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import StatsSection from "@/components/landing/StatsSection";
import ProfileSection from "@/components/landing/ProfileSection";
import ServicesSection from "@/components/landing/ServicesSection";
import TeamSection from "@/components/landing/TeamSection";
import NewsSection from "@/components/landing/NewsSection";
import Footer from "@/components/landing/Footer";

const Index = () => (
  <div className="min-h-screen">
    <Navbar />
    <Hero />
    <StatsSection />
    <ProfileSection />
    <ServicesSection />
    <TeamSection />
    <NewsSection />
    <Footer />
  </div>
);

export default Index;
