import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Calendar, ArrowRight, ThumbsUp, Share2 } from "lucide-react";
import { Berita } from "@/lib/types";
import { beritaToSlug } from "@/lib/berita-utils";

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

const NewsSection = () => {
  const [latest, setLatest] = useState<Berita[]>([]);

  useEffect(() => {
    const fetchBerita = async () => {
      try {
        const res = await fetch("/api/berita");
        if (!res.ok) return;

        const list = (await res.json()) as BeritaApiResponse[];
        setLatest(
          list.slice(0, 3).map((item) => ({
            ...item,
            id: String(item.id),
            gambar: getImageUrl(item.gambar),
          })),
        );
      } catch {
        setLatest([]);
      }
    };

    fetchBerita();
  }, []);

  return (
    <section id="berita" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-foreground mb-2">
          Berita Terbaru
        </h2>
        <p className="text-center text-muted-foreground mb-10">
          Informasi dan kegiatan terbaru
        </p>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-8">
          {latest.map((b) => (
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
                  <span className="text-4xl font-bold text-navy/20">BAPAS</span>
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
                <h3 className="font-bold text-foreground group-hover:text-navy transition-colors line-clamp-2">
                  {b.judul}
                </h3>
                <p className="text-muted-foreground text-sm mt-2 line-clamp-2">
                  {b.isi}
                </p>
              </div>
            </Link>
          ))}
        </div>
        <div className="text-center">
          <Link
            to="/berita"
            className="inline-flex items-center gap-2 bg-navy text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:bg-navy-light transition-colors"
          >
            Lihat Semua Berita <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
