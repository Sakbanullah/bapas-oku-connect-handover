import type { ReactNode } from "react";
import { BookOpenText, FileText, Users } from "lucide-react";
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
    icon: <BookOpenText size={32} />,
    title: "Buku Tamu",
    desc: "Isi daftar tamu Bapas OKU Induk secara online.",
    route: "/buku-tamu",
    ariaLabel: "Pergi ke halaman buku tamu",
  },
  {
    icon: <FileText size={32} />,
    title: "Registrasi Klien Online",
    desc: "Registrasi klien online.",
    route: "/registrasi-klien",
    ariaLabel: "Pergi ke halaman registrasi klien online",
  },
  {
    icon: <Users size={32} />,
    title: "Wajib Lapor",
    desc: "Bimbingan dan pengawasan terhadap klien dewasa dan anak dalam proses reintegrasi.",
    route: "/wajib-lapor",
    ariaLabel: "Pergi ke halaman wajib lapor online",
  },
];

const ServiceCard = ({ service }: { service: Service }) => {
  const cardContent = (
    <div className="flex h-full min-h-[300px] flex-col rounded-xl border border-border bg-card p-8 text-center shadow-md transition-shadow group hover:shadow-lg">
      <div className="mb-4 flex h-16 w-16 shrink-0 items-center justify-center self-center rounded-full bg-navy/10 text-navy transition-colors group-hover:bg-gold/20 group-hover:text-gold">
        {service.icon}
      </div>
      <h3 className="mb-2 text-lg font-bold text-foreground">{service.title}</h3>
      <p className="flex-1 text-sm text-muted-foreground">{service.desc}</p>
    </div>
  );

  if (service.route) {
    return (
      <Link
        to={service.route}
        aria-label={service.ariaLabel}
        className="group block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/80"
      >
        {cardContent}
      </Link>
    );
  }

  return <div className="h-full">{cardContent}</div>;
};

const ServicesSection = () => (
  <section id="layanan" className="py-20 bg-secondary">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl font-bold text-center text-foreground mb-2">Layanan Kami</h2>
      <p className="text-center text-muted-foreground mb-10">Pelayanan profesional untuk masyarakat</p>
      <div className="grid auto-rows-fr gap-8 md:grid-cols-3 max-w-5xl mx-auto">
        {services.map((service) => (
          <ServiceCard key={service.title} service={service} />
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
