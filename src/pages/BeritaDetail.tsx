import { useParams, Link } from "react-router-dom";
import { Calendar, ArrowLeft } from "lucide-react";
import { dummyBerita } from "@/lib/dummy-data";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

const BeritaDetail = () => {
  const { id } = useParams();
  const berita = dummyBerita.find(b => b.id === id);
  const others = dummyBerita.filter(b => b.id !== id).slice(0, 3);

  if (!berita) return <div className="min-h-screen flex items-center justify-center">Berita tidak ditemukan.</div>;

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-24 pb-16 bg-background">
        <div className="container mx-auto px-4">
          <Link to="/berita" className="inline-flex items-center gap-2 text-navy hover:text-navy-light text-sm mb-6">
            <ArrowLeft size={16} /> Kembali
          </Link>
          <div className="grid lg:grid-cols-3 gap-8">
            <article className="lg:col-span-2">
              <div className="h-64 bg-navy/5 rounded-xl flex items-center justify-center mb-6">
                <span className="text-6xl font-bold text-navy/20">BAPAS</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground text-sm mb-3">
                <Calendar size={16} />
                <span>{new Date(berita.tanggal).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}</span>
              </div>
              <h1 className="text-3xl font-bold text-foreground mb-4">{berita.judul}</h1>
              <p className="text-muted-foreground leading-relaxed whitespace-pre-line">{berita.isi}</p>
            </article>
            <aside>
              <h3 className="font-bold text-foreground mb-4">Berita Lainnya</h3>
              <div className="space-y-4">
                {others.map(b => (
                  <Link to={`/berita/${b.id}`} key={b.id} className="block bg-card rounded-lg p-4 shadow-sm border border-border hover:shadow-md transition-shadow">
                    <p className="text-xs text-muted-foreground mb-1">{new Date(b.tanggal).toLocaleDateString("id-ID")}</p>
                    <p className="text-sm font-semibold text-foreground line-clamp-2">{b.judul}</p>
                  </Link>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default BeritaDetail;
