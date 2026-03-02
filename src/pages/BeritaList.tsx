import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Calendar, ArrowLeft } from "lucide-react";
import { Berita } from "@/lib/types";
import { beritaToSlug } from "@/lib/berita-utils";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

type BeritaApiResponse = {
  id: number | string;
  judul: string;
  isi: string;
  gambar?: string;
  tanggal: string;
  likeCount?: number;
  shareCount?: number;
};

const getImageUrl = (gambar?: string) => {
  if (!gambar) return "";
  return "/" + gambar.replace(/\\/g, "/");
};

const BeritaList = () => {
  const [berita, setBerita] = useState<Berita[]>([]);

  useEffect(() => {
    const fetchBerita = async () => {
      try {
        const res = await fetch("/api/berita");
        if (!res.ok) return;

        const list = (await res.json()) as BeritaApiResponse[];
        setBerita(
          list.map((item) => ({
            ...item,
            id: String(item.id),
            gambar: getImageUrl(item.gambar),
          })),
        );
      } catch {
        setBerita([]);
      }
    };

    fetchBerita();
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-24 pb-16 bg-background">
        <div className="container mx-auto px-4">
          <Link
            to="/"
            className="group inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:border-navy/30 hover:bg-navy/5 hover:text-navy active:translate-y-0 mb-6"
          >
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-navy/10 text-navy transition-colors group-hover:bg-navy group-hover:text-white">
              <ArrowLeft size={14} />
            </span>
            Kembali ke Beranda
          </Link>
          <h1 className="text-3xl font-bold text-foreground mb-8">
            Semua Berita
          </h1>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {berita.map((b) => (
              <Link
                to={`/berita/${beritaToSlug(b.judul)}`}
                key={b.id}
                className="bg-card rounded-xl overflow-hidden shadow-md border border-border hover:shadow-lg transition-shadow group"
              >
                {b.gambar ? (
                  <img
                    src={b.gambar}
                    alt={b.judul}
                    className="h-48 w-full object-cover"
                  />
                ) : (
                  <div className="h-48 bg-navy/5 flex items-center justify-center">
                    <span className="text-4xl font-bold text-navy/20">
                      BAPAS
                    </span>
                  </div>
                )}
                <div className="p-5">
                  <div className="flex items-center gap-2 text-muted-foreground text-xs mb-2">
                    <Calendar size={14} />
                    <span>
                      {new Date(b.tanggal).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                  <h3 className="font-bold text-foreground group-hover:text-navy line-clamp-2">
                    {b.judul}
                  </h3>
                  <p className="text-muted-foreground text-sm mt-2 line-clamp-3">
                    {b.isi}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default BeritaList;
