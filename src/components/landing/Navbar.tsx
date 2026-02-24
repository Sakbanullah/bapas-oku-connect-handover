import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const links = [
    { label: "Beranda", href: "#beranda" },
    { label: "Profil", href: "#profil" },
    { label: "Layanan", href: "#layanan" },
    { label: "Berita", href: "#berita" },
    { label: "Kontak", href: "#kontak" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-navy-dark/95 backdrop-blur-sm border-b border-navy-light/30">
      <div className="container mx-auto px-4 flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gold flex items-center justify-center font-bold text-navy-dark text-lg">B</div>
          <div className="hidden sm:block">
            <p className="text-primary-foreground font-bold text-sm leading-tight">BAPAS KELAS II</p>
            <p className="text-gold text-xs">OKU INDUK</p>
          </div>
        </Link>
        <div className="hidden md:flex items-center gap-6">
          {links.map(l => (
            <a key={l.href} href={l.href} className="text-primary-foreground/80 hover:text-gold text-sm font-medium transition-colors">{l.label}</a>
          ))}
          <Link to="/login" className="bg-gold text-navy-dark px-4 py-2 rounded-md text-sm font-semibold hover:bg-gold-light transition-colors">Login</Link>
        </div>
        <button className="md:hidden text-primary-foreground" onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-navy-dark border-t border-navy-light/30 py-4 px-4 space-y-3">
          {links.map(l => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block text-primary-foreground/80 hover:text-gold text-sm font-medium">{l.label}</a>
          ))}
          <Link to="/login" onClick={() => setOpen(false)} className="block bg-gold text-navy-dark px-4 py-2 rounded-md text-sm font-semibold text-center hover:bg-gold-light transition-colors">Login</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
