import { Link } from "react-router-dom";
import { Calendar, ArrowLeft } from "lucide-react";
import { dummyBerita } from "@/lib/dummy-data";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

const BeritaList = () => (
  <div className="min-h-screen">
    <Navbar />
    <div className="pt-24 pb-16 bg-background">
      <div className="container mx-auto px-4">
        <Link to="/" className="inline-flex items-center gap-2 text-navy hover:text-navy-light text-sm mb-6">
          <ArrowLeft size={16} /> Kembali ke Beranda
        </Link>
        <h1 className="text-3xl font-bold text-foreground mb-8">Semua Berita</h1>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {dummyBerita.map(b => (
            <Link to={`/berita/${b.id}`} key={b.id} className="bg-card rounded-xl overflow-hidden shadow-md border border-border hover:shadow-lg transition-shadow group">
              <div className="h-48 bg-navy/5 flex items-center justify-center">
                <span className="text-4xl font-bold text-navy/20">BAPAS</span>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 text-muted-foreground text-xs mb-2">
                  <Calendar size={14} />
                  <span>{new Date(b.tanggal).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}</span>
                </div>
                <h3 className="font-bold text-foreground group-hover:text-navy line-clamp-2">{b.judul}</h3>
                <p className="text-muted-foreground text-sm mt-2 line-clamp-3">{b.isi}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
    <Footer />
  </div>
);

export default BeritaList;
