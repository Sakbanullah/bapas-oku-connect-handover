import { FileText, Users, Scale } from "lucide-react";

const services = [
  { icon: <FileText size={32} />, title: "Penelitian Kemasyarakatan", desc: "Pembuatan Litmas untuk kepentingan peradilan, pembinaan, dan reintegrasi sosial." },
  { icon: <Users size={32} />, title: "Pembimbingan Klien", desc: "Bimbingan dan pengawasan terhadap klien dewasa dan anak dalam proses reintegrasi." },
  { icon: <Scale size={32} />, title: "Pendampingan Hukum", desc: "Pendampingan dalam proses diversi dan sidang peradilan anak." },
];

const ServicesSection = () => (
  <section id="layanan" className="py-20 bg-secondary">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl font-bold text-center text-foreground mb-2">Layanan Kami</h2>
      <p className="text-center text-muted-foreground mb-10">Pelayanan profesional untuk masyarakat</p>
      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {services.map((s, i) => (
          <div key={i} className="bg-card rounded-xl p-8 shadow-md border border-border hover:shadow-lg transition-shadow text-center group">
            <div className="w-16 h-16 mx-auto rounded-full bg-navy/10 flex items-center justify-center mb-4 text-navy group-hover:bg-gold/20 group-hover:text-gold transition-colors">
              {s.icon}
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2">{s.title}</h3>
            <p className="text-muted-foreground text-sm">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
