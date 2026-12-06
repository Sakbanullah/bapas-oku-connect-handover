import { useEffect } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

type ImageLightboxProps = {
  image: {
    src: string;
    alt: string;
  } | null;
  onClose: () => void;
  ariaLabel: string;
};

const ImageLightbox = ({ image, onClose, ariaLabel }: ImageLightboxProps) => {
  useEffect(() => {
    if (!image) return;

    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", handleEsc);

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      window.removeEventListener("keydown", handleEsc);
    };
  }, [image, onClose]);

  if (!image || typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <div
      className="fixed inset-0 z-[100000] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] max-w-[92vw] items-center justify-center"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute -right-3 -top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white shadow-lg transition hover:scale-105 hover:bg-black sm:-right-4 sm:-top-4"
          aria-label="Tutup preview gambar"
        >
          <X size={18} />
        </button>
        <img
          src={image.src}
          alt={image.alt}
          className="max-h-[88vh] max-w-[88vw] rounded-2xl border border-white/10 bg-black/40 object-contain shadow-2xl"
        />
      </div>
    </div>,
    document.body,
  );
};

export default ImageLightbox;
