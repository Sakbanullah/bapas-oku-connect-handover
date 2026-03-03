import { Link } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const profileLinks = [
  { label: "Sambutan", to: "/profil/sambutan" },
  { label: "Struktur Organisasi", to: "/profil/struktur-organisasi" },
  { label: "Visi dan Misi", to: "/profil/visi-dan-misi" },
  { label: "Tugas dan Fungsi", to: "/profil/tugas-dan-fungsi" },
  { label: "Sejarah Singkat", to: "/profil/sejarah-singkat" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileProfileOpen, setMobileProfileOpen] = useState(false);
  const lastScrollYRef = useRef(0);
  const profileMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      if (currentY <= 10) {
        setHidden(false);
      } else if (currentY > lastScrollYRef.current) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      lastScrollYRef.current = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target as Node)
      ) {
        setProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 bg-navy-dark/95 backdrop-blur-sm border-b border-navy-light/30 transition-transform duration-300 ${
        hidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between h-20">
        <Link to="/" className="flex items-center gap-3">
          <img
            src="/img/logonavbar.png"
            alt="Logo Bapas Kelas II OKU Induk"
            className="h-14 sm:h-16 w-auto object-contain"
          />
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <Link
            to="/"
            className="text-primary-foreground/80 hover:text-gold text-sm font-medium transition-colors"
          >
            Beranda
          </Link>

          <div className="relative" ref={profileMenuRef}>
            <button
              type="button"
              onClick={() => setProfileOpen((prev) => !prev)}
              className="inline-flex items-center gap-1 text-primary-foreground/80 hover:text-gold text-sm font-medium transition-colors"
            >
              Profil
              <ChevronDown
                size={16}
                className={`transition-transform ${profileOpen ? "rotate-180" : ""}`}
              />
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-3 w-56 rounded-lg border border-navy-light/40 bg-navy-dark shadow-xl py-2">
                {profileLinks.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setProfileOpen(false)}
                    className="block px-4 py-2 text-sm text-primary-foreground/85 hover:bg-navy-light/25 hover:text-gold transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/berita"
            className="text-primary-foreground/80 hover:text-gold text-sm font-medium transition-colors"
          >
            Berita
          </Link>
        </div>

        <button
          className="md:hidden text-primary-foreground"
          onClick={() => setOpen(!open)}
          type="button"
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-navy-dark border-t border-navy-light/30 py-4 px-4 space-y-3">
          <Link
            to="/"
            onClick={() => setOpen(false)}
            className="block text-primary-foreground/80 hover:text-gold text-sm font-medium"
          >
            Beranda
          </Link>

          <div>
            <button
              type="button"
              onClick={() => setMobileProfileOpen((prev) => !prev)}
              className="w-full flex items-center justify-between text-primary-foreground/80 hover:text-gold text-sm font-medium"
            >
              Profil
              <ChevronDown
                size={16}
                className={`transition-transform ${mobileProfileOpen ? "rotate-180" : ""}`}
              />
            </button>

            {mobileProfileOpen && (
              <div className="mt-2 ml-3 space-y-2 border-l border-navy-light/40 pl-3">
                {profileLinks.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => {
                      setOpen(false);
                      setMobileProfileOpen(false);
                    }}
                    className="block text-primary-foreground/75 hover:text-gold text-sm"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/berita"
            onClick={() => setOpen(false)}
            className="block text-primary-foreground/80 hover:text-gold text-sm font-medium"
          >
            Berita
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
