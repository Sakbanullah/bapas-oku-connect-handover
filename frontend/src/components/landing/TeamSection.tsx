import { useEffect, useMemo, useState } from "react";
import { User } from "lucide-react";
import { apiClient as axios } from "@/lib/api";

type PegawaiApiItem = {
  id: string | number;
  nama: string;
  jabatan: string;
  kategori?: string;
  foto?: string;
};

const TeamSection = () => {
  const [pegawai, setPegawai] = useState<PegawaiApiItem[]>([]);

  useEffect(() => {
    const fetchPegawai = async () => {
      try {
        const res = await axios.get<PegawaiApiItem[]>("/api/pegawai");
        setPegawai(Array.isArray(res.data) ? res.data : []);
      } catch (error) {
        setPegawai([]);
      }
    };

    fetchPegawai();
  }, []);

  const getFotoUrl = (foto?: string) => {
    if (!foto) return "";
    if (foto.startsWith("http://") || foto.startsWith("https://")) return foto;
    if (foto.startsWith("/")) return foto.replace(/\\/g, "/");
    return `/${foto.replace(/\\/g, "/")}`;
  };

  const normalizedAndSorted = useMemo(() => {
    const score = (item: PegawaiApiItem) => {
      const jabatan = String(item.jabatan || "").toLowerCase();
      const kategori = String(item.kategori || "").toLowerCase();
      if (jabatan.includes("kepala")) return 0;
      if (kategori.includes("struktural")) return 1;
      if (kategori.includes("fungsional")) return 2;
      if (kategori.includes("pembimbing")) return 3;
      if (jabatan.includes("dewasa")) return 4;
      if (jabatan.includes("anak")) return 5;
      return 6;
    };

    return [...pegawai]
      .map((item) => ({
        ...item,
        id: String(item.id),
        nama: String(item.nama || "").trim(),
        jabatan: String(item.jabatan || "").trim(),
        foto: getFotoUrl(item.foto),
      }))
      .sort((a, b) => {
        const diff = score(a) - score(b);
        if (diff !== 0) return diff;
        return a.nama.localeCompare(b.nama, "id");
      });
  }, [pegawai]);

  const topRow = normalizedAndSorted.slice(0, 4);
  const bottomRow = normalizedAndSorted.slice(4);

  const PersonCard = ({
    nama,
    jabatan,
    foto,
  }: {
    nama: string;
    jabatan: string;
    foto?: string;
  }) => (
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
        {normalizedAndSorted.length === 0 ? (
          <div className="text-center text-muted-foreground">
            Data struktur organisasi belum tersedia.
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-6">
              {topRow.map((p) => (
                <PersonCard key={p.id} {...p} />
              ))}
            </div>
            {bottomRow.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
                {bottomRow.map((p) => (
                  <PersonCard key={p.id} {...p} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};

export default TeamSection;
