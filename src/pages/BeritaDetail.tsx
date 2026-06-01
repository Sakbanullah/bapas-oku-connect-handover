import { useEffect, useMemo, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Calendar, Eye, Share2, ThumbsUp, UserRound } from "lucide-react";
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

const formatArticleText = (text: string) => {
  return text
    .split("\n")
    .map((line) =>
      line
        .replace(/\s+/g, " ")
        .replace(/\s([,.;:!?])/g, "$1")
        .replace(/([,.;:!?])([^\s])/g, "$1 $2")
        .trim(),
    )
    .join("\n");
};

const splitArticleParagraphs = (text: string) =>
  text
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

const BeritaDetail = () => {
  const { id: slugOrId } = useParams();
  const navigate = useNavigate();
  const [allBerita, setAllBerita] = useState<Berita[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSharing, setIsSharing] = useState(false);
  const [isLiking, setIsLiking] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  useEffect(() => {
    const fetchBerita = async () => {
      try {
        const res = await fetch("/api/berita");
        if (!res.ok) return;

        const list = (await res.json()) as BeritaApiResponse[];
        setAllBerita(
          list.map((item) => ({
            ...item,
            id: String(item.id),
            gambar: getImageUrl(item.gambar),
          })),
        );
      } catch {
        setAllBerita([]);
      } finally {
        setLoading(false);
      }
    };

    fetchBerita();
  }, []);

  const berita = useMemo(() => {
    if (!slugOrId) return undefined;
    return allBerita.find(
      (b) => b.id === slugOrId || beritaToSlug(b.judul) === slugOrId,
    );
  }, [allBerita, slugOrId]);
  const beritaId = berita?.id;
  
  // Increment view count each time detail page is opened
  useEffect(() => {
    if (!beritaId) return;

    (async () => {
      try {
        const res = await fetch(`/api/berita/${beritaId}/view`, {
          method: "POST",
        });
        if (!res.ok) return;
        const json = await res.json();
        const newCount = Number(json.viewCount || 0);
        setAllBerita((prev) =>
          prev.map((item) =>
            item.id === beritaId ? { ...item, viewCount: newCount } : item,
          ),
        );
      } catch (err) {
        // ignore view increment errors
      }
    })();
  }, [beritaId]);
  const others = useMemo(
    () => allBerita.filter((b) => b.id !== berita?.id).slice(0, 3),
    [allBerita, berita?.id],
  );
  const likeStorageKey = useMemo(
    () => (berita?.id ? `berita_liked_${berita.id}` : ""),
    [berita?.id],
  );
  const formattedIsi = useMemo(
    () => formatArticleText(berita?.isi || ""),
    [berita?.isi],
  );
  const articleParagraphs = useMemo(
    () => splitArticleParagraphs(formattedIsi),
    [formattedIsi],
  );

  useEffect(() => {
    if (!likeStorageKey) return;
    setIsLiked(localStorage.getItem(likeStorageKey) === "1");
  }, [likeStorageKey]);

  useEffect(() => {
    if (!berita || !slugOrId) return;
    const canonicalSlug = beritaToSlug(berita.judul);
    if (slugOrId !== canonicalSlug) {
      navigate(`/berita/${canonicalSlug}`, { replace: true });
    }
  }, [berita, slugOrId, navigate]);

  const handleShare = async () => {
    if (!berita || isSharing) return;
    setIsSharing(true);
    try {
      const shareUrl = window.location.href;
      if (navigator.share) {
        await navigator.share({
          title: berita.judul,
          text: berita.judul,
          url: shareUrl,
        });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareUrl);
        alert("Link berita berhasil disalin.");
      }

      const res = await fetch(`/api/berita/${berita.id}/share`, {
        method: "POST",
      });
      if (res.ok) {
        const json = await res.json();
        setAllBerita((prev) =>
          prev.map((item) =>
            item.id === berita.id
              ? { ...item, shareCount: Number(json.shareCount || 0) }
              : item,
          ),
        );
      }
    } finally {
      setIsSharing(false);
    }
  };

  const handleLike = async () => {
    if (!berita || isLiking) return;
    setIsLiking(true);
    try {
      const endpoint = isLiked
        ? `/api/berita/${berita.id}/unlike`
        : `/api/berita/${berita.id}/like`;
      const res = await fetch(endpoint, { method: "POST" });
      if (res.ok) {
        const json = await res.json();
        setAllBerita((prev) =>
          prev.map((item) =>
            item.id === berita.id
              ? { ...item, likeCount: Number(json.likeCount || 0) }
              : item,
          ),
        );
        if (likeStorageKey) {
          if (isLiked) {
            localStorage.removeItem(likeStorageKey);
          } else {
            localStorage.setItem(likeStorageKey, "1");
          }
        }
        setIsLiked(!isLiked);
      }
    } finally {
      setIsLiking(false);
    }
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        Memuat berita...
      </div>
    );
  if (!berita)
    return (
      <div className="min-h-screen flex items-center justify-center">
        Berita tidak ditemukan.
      </div>
    );

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-24 pb-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            <article className="lg:col-span-2">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground leading-tight mb-4">
                {berita.judul}
              </h1>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-muted-foreground text-sm mb-6 border-y border-border py-3">
                <span className="inline-flex items-center gap-2">
                  <UserRound size={15} />
                  Redaksi Bapas
                </span>
                <span className="inline-flex items-center gap-2">
                  <Calendar size={15} />
                  {new Date(berita.tanggal).toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Eye size={15} />
                  {berita.viewCount || 0} dilihat
                </span>
              </div>

              {berita.gambar ? (
                <img
                  src={berita.gambar}
                  alt={berita.judul}
                  className="w-full rounded-xl mb-6"
                />
              ) : (
                <div className="h-64 bg-navy/5 rounded-xl flex items-center justify-center mb-6">
                  <span className="text-6xl font-bold text-navy/20">BAPAS</span>
                </div>
              )}

              <div className="space-y-3 text-muted-foreground text-[16px] leading-7">
                {articleParagraphs.map((paragraph, index) => (
                  <p key={index} className="whitespace-pre-line">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="flex items-center gap-3 mt-8">
                <button
                  onClick={handleShare}
                  disabled={isSharing}
                  className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm hover:bg-muted font-medium transition-colors"
                >
                  <Share2 size={16} className="text-navy" />
                  Bagikan
                </button>

                <button
                  onClick={handleLike}
                  disabled={isLiking}
                  className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-all disabled:opacity-60 disabled:cursor-not-allowed ${
                    isLiked
                      ? "border-blue-300 bg-blue-50 text-blue-600 shadow-sm"
                      : "border-border hover:bg-muted"
                  }`}
                >
                  <ThumbsUp size={16} />
                  {isLiked ? "Liked" : "Like"}
                </button>
              </div>
            </article>

            <aside className="h-fit">
              <h3 className="font-bold text-foreground mb-4">Berita Lainnya</h3>
              <div className="space-y-4">
                {others.map((b) => (
                  <Link
                    to={`/berita/${beritaToSlug(b.judul)}`}
                    key={b.id}
                    className="block bg-card rounded-lg p-4 shadow-sm border border-border hover:shadow-md transition-shadow"
                  >
                    <p className="text-xs text-muted-foreground mb-1">
                      {new Date(b.tanggal).toLocaleDateString("id-ID")}
                    </p>
                    <p className="text-sm font-semibold text-foreground line-clamp-2">
                      {b.judul}
                    </p>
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
