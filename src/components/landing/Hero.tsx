import { Shield, ArrowDown } from "lucide-react";

const Hero = () => (
  <section
    id="beranda"
    className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-navy-dark via-navy to-navy-light overflow-hidden"
  >
    <div className="absolute inset-0 opacity-10">
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-gold blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-gold blur-3xl" />
    </div>
    <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
      <div className="flex justify-center mb-6">
        <div className="w-24 h-24 rounded-full bg-gold/20 border-2 border-gold flex items-center justify-center">
          <Shield className="w-12 h-12 text-gold" />
        </div>
      </div>
      <h1 className="text-4xl md:text-6xl font-extrabold text-primary-foreground mb-4 tracking-tight">
        BALAI PEMASYARAKATAN
      </h1>
      <p className="text-2xl md:text-3xl font-bold text-gold mb-4">
        KELAS II OKU INDUK
      </p>
      <p className="text-primary-foreground/70 text-lg max-w-2xl mx-auto mb-8">
        kementerian imigrasi dan pemasyarakatan Republik Indonesia — Kantor Wilayah Sumatera Selatan
      </p>
      <a
        href="#statistik"
        className="inline-flex items-center gap-2 bg-gold text-navy-dark px-6 py-3 rounded-lg font-semibold hover:bg-gold-light transition-colors"
      >
        Jelajahi <ArrowDown size={18} />
      </a>
    </div>
  </section>
);

export default Hero;
