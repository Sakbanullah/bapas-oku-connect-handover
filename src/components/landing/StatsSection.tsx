import { useEffect, useState, useRef } from "react";
import { Users, UserCheck, Briefcase, Baby, User } from "lucide-react";

interface StatCardProps {
  icon: React.ReactNode;
  value: number;
  label: string;
  delay: number;
}

const StatCard = ({ icon, value, label, delay }: StatCardProps) => {
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setVisible(true);
    }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    const timeout = setTimeout(() => {
      let start = 0;
      const step = Math.max(1, Math.floor(value / 40));
      const interval = setInterval(() => {
        start += step;
        if (start >= value) { setCount(value); clearInterval(interval); }
        else setCount(start);
      }, 30);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(timeout);
  }, [visible, value, delay]);

  return (
    <div ref={ref} className="bg-card rounded-xl p-6 shadow-lg border border-border hover:shadow-xl transition-shadow text-center">
      <div className="w-14 h-14 mx-auto rounded-full bg-navy/10 flex items-center justify-center mb-3 text-navy">
        {icon}
      </div>
      <p className="text-3xl font-extrabold text-navy">{count}</p>
      <p className="text-sm text-muted-foreground mt-1">{label}</p>
    </div>
  );
};

const StatsSection = () => (
  <section id="statistik" className="py-20 bg-secondary">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl font-bold text-center text-foreground mb-2">Statistik</h2>
      <p className="text-center text-muted-foreground mb-10">Data pegawai dan klien Bapas Kelas II OKU Induk</p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto mb-6">
        <StatCard icon={<Users size={28} />} value={5} label="Pejabat Struktural" delay={0} />
        <StatCard icon={<UserCheck size={28} />} value={12} label="Fungsional Umum" delay={100} />
        <StatCard icon={<Briefcase size={28} />} value={8} label="Pembimbing Kemasyarakatan" delay={200} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-xl mx-auto">
        <StatCard icon={<User size={28} />} value={45} label="Klien Dewasa" delay={300} />
        <StatCard icon={<Baby size={28} />} value={12} label="Klien Anak" delay={400} />
      </div>
    </div>
  </section>
);

export default StatsSection;
