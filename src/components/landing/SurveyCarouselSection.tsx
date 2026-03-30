import { useEffect, useState } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { SurveyCarouselItem } from "@/lib/types";
import { cn } from "@/lib/utils";

const getImageUrl = (gambar?: string) => {
  if (!gambar) return "";
  return "/" + gambar.replace(/\\/g, "/");
};

const fallbackSlides: SurveyCarouselItem[] = [
  { id: "placeholder-1", judul: "Survei SPAK", jenis: "SPAK" },
  { id: "placeholder-2", judul: "Survei SPKP", jenis: "SPKP" },
  { id: "placeholder-3", judul: "Survei Layanan", jenis: "SURVEI" },
];

const SurveyCarouselSection = () => {
  const [items, setItems] = useState<SurveyCarouselItem[]>([]);
  const [api, setApi] = useState<CarouselApi | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [snapCount, setSnapCount] = useState(0);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const res = await fetch("/api/survey-carousel?limit=3");
        if (!res.ok) return;
        const list = (await res.json()) as SurveyCarouselItem[];
        setItems(
          list.map((item) => ({
            ...item,
            id: String(item.id),
            gambar: getImageUrl(item.gambar),
          })),
        );
      } catch {
        setItems([]);
      }
    };

    fetchItems();
  }, []);

  useEffect(() => {
    if (!api) return;
    api.reInit();
  }, [api, items.length]);

  useEffect(() => {
    if (!api) return;
    const updateState = () => {
      setSelectedIndex(api.selectedScrollSnap());
      setSnapCount(api.scrollSnapList().length);
    };

    updateState();
    api.on("select", updateState);
    api.on("reInit", updateState);

    return () => {
      api.off("select", updateState);
      api.off("reInit", updateState);
    };
  }, [api]);

  useEffect(() => {
    if (!api || snapCount <= 1) return;
    const intervalId = setInterval(() => {
      if (api.canScrollNext()) {
        api.scrollNext();
      } else {
        api.scrollTo(0);
      }
    }, 6000);

    return () => clearInterval(intervalId);
  }, [api, snapCount]);

  const displayItems = items.length > 0 ? items : fallbackSlides;
  const showDots = snapCount > 1;

  return (
    <section id="survei" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-foreground mb-2">
            Hasil Survei SPAK & SPKP
          </h2>
        </div>

        <div className="max-w-3xl w-full mx-auto flex justify-center">
          <Carousel
            setApi={setApi}
            opts={{ loop: displayItems.length > 1 }}
            className="relative w-fit"
          >
            <CarouselContent className="ml-0">
              {displayItems.map((item) => (
                <CarouselItem key={item.id} className="pl-0">
                  <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-lg w-fit mx-auto">
                    {item.gambar ? (
                      <div className="w-fit">
                        <img
                          src={item.gambar}
                          alt={item.judul || "Hasil survei"}
                          className="block w-auto h-auto max-w-full max-h-[520px] mx-auto"
                        />
                      </div>
                    ) : (
                      <div className="h-64 md:h-[360px] w-full bg-navy/5 flex items-center justify-center">
                        <div className="text-center">
                          <p className="text-sm font-semibold text-navy">
                            Gambar survei belum tersedia
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Unggah dari dashboard admin
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:inline-flex -left-3" />
            <CarouselNext className="hidden md:inline-flex -right-3" />
          </Carousel>

          {showDots && (
            <div className="flex items-center justify-center gap-2 mt-4">
              {Array.from({ length: snapCount }).map((_, index) => (
                <button
                  key={`dot-${index}`}
                  type="button"
                  onClick={() => api?.scrollTo(index)}
                  aria-label={`Ke slide ${index + 1}`}
                  className={cn(
                    "h-2.5 w-2.5 rounded-full transition-colors",
                    index === selectedIndex
                      ? "bg-navy"
                      : "bg-muted-foreground/30 hover:bg-muted-foreground/60",
                  )}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default SurveyCarouselSection;
