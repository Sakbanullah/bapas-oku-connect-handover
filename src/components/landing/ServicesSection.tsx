import type { ReactNode } from "react";
import { FileText, Users, Scale } from "lucide-react";
import { Link } from "react-router-dom";

type Service = {
  icon: ReactNode;
  title: string;
  desc: string;
  route?: string;
  ariaLabel?: string;
};

const services: Service[] = [
  {
    icon: <FileText size={32} />,
    title: "Registrasi Klien Online",
    desc: "Registrasi klien online.",
    route: "/registrasi-klien",
    ariaLabel: "Pergi ke halaman registrasi klien online",
  },
  { icon: <Users size={32} />, title: "Pembimbingan Klien", desc: "Bimbingan dan pengawasan terhadap klien dewasa dan anak dalam proses reintegrasi." },
  { icon: <Scale size={32} />, title: "Pendampingan Hukum", desc: "Pendampingan dalam proses diversi dan sidang peradilan anak." },
];

const ServiceCard = ({ service }: { service: Service }) => {
  const cardContent = (
    <div className="bg-card rounded-xl p-8 shadow-md border border-border hover:shadow-lg transition-shadow text-center group">
      <div className="w-16 h-16 mx-auto rounded-full bg-navy/10 flex items-center justify-center mb-4 text-navy group-hover:bg-gold/20 group-hover:text-gold transition-colors">
        {service.icon}
      </div>
      <h3 className="text-lg font-bold text-foreground mb-2">{service.title}</h3>
      <p className="text-muted-foreground text-sm">{service.desc}</p>
    </div>
  );

  if (service.route) {
    return (
      <Link
        to={service.route}
        aria-label={service.ariaLabel}
        className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/80 rounded-2xl"
      >
        {cardContent}
      </Link>
    );
  }

  return cardContent;
};

const ServicesSection = () => (
  <section id="layanan" className="py-20 bg-secondary">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl font-bold text-center text-foreground mb-2">Layanan Kami</h2>
      <p className="text-center text-muted-foreground mb-10">Pelayanan profesional untuk masyarakat</p>
      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {services.map((service) => (
          <ServiceCard key={service.title} service={service} />
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
