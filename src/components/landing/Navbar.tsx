import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const Navbar = () => {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollYRef = useRef(0);
  const links = [
    { label: "Beranda", section: "beranda" },
    { label: "Profil", section: "profil" },
    { label: "Layanan", section: "layanan" },
    { label: "Berita", section: "berita" },
    { label: "Kontak", section: "kontak" },
  ];

  const isHome = location.pathname === "/";
  const getNavHref = (section: string) =>
    isHome ? `#${section}` : `/#${section}`;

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
          {links.map((l) => (
            <a
              key={l.section}
              href={getNavHref(l.section)}
              className="text-primary-foreground/80 hover:text-gold text-sm font-medium transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>
        <button
          className="md:hidden text-primary-foreground"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-navy-dark border-t border-navy-light/30 py-4 px-4 space-y-3">
          {links.map((l) => (
            <a
              key={l.section}
              href={getNavHref(l.section)}
              onClick={() => setOpen(false)}
              className="block text-primary-foreground/80 hover:text-gold text-sm font-medium"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
