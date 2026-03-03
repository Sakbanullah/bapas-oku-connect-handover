import { User } from "lucide-react";
import { dummyPegawai } from "@/lib/dummy-data";

const TeamSection = () => {
  const topRow = dummyPegawai.filter(p => ["kepala", "pejabat", "pk", "kepegawaian"].includes(p.kategori));
  const bottomRow = dummyPegawai.filter(p => ["bkd", "bka"].includes(p.kategori));

  const PersonCard = ({ nama, jabatan, foto }: { nama: string; jabatan: string; foto?: string }) => (
    <div className="bg-card rounded-xl p-6 shadow-md border border-border text-center hover:shadow-lg transition-shadow">
      <div className="w-20 h-20 mx-auto rounded-full bg-navy/10 flex items-center justify-center mb-3 overflow-hidden">
        {foto ? (
          <img src={foto} alt={nama} className="w-full h-full object-cover" />
        ) : (
          <User size={36} className="text-navy/50" />
        )}
      </div>
      <h4 className="font-bold text-foreground text-sm">{nama}</h4>
      <p className="text-muted-foreground text-xs mt-1">{jabatan}</p>
    </div>
  );

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-foreground mb-2">Struktur Organisasi</h2>
        <p className="text-center text-muted-foreground mb-10">Pejabat dan pegawai Bapas Kelas II OKU Induk</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-6">
          {topRow.map(p => <PersonCard key={p.id} {...p} />)}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-xl mx-auto">
          {bottomRow.map(p => <PersonCard key={p.id} {...p} />)}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
