import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Youtube,
} from "lucide-react";

const Footer = () => (
  <footer id="kontak" className="bg-navy-dark text-primary-foreground py-14">
    <div className="container mx-auto px-4">
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mb-10">
        <div>
          <h3 className="font-bold text-lg mb-3 text-gold">BAPAS Kelas II OKU Induk</h3>
          <p className="text-primary-foreground/75 text-sm leading-7">
            Balai Pemasyarakatan Kelas II OKU Induk merupakan unit pelaksana
            teknis pemasyarakatan pada bidang pembimbingan kemasyarakatan.
          </p>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-3 text-gold">Kontak</h3>
          <div className="space-y-2.5 text-sm text-primary-foreground/75 leading-7">
            <p className="flex items-start gap-2">
              <MapPin size={16} className="shrink-0 mt-1 text-gold" />
              Jl. Hijrah, Kemelak Bindung Langit, Kec. Baturaja Timur,
              Kabupaten Ogan Komering Ulu, Sumatera Selatan 32111
            </p>
            <p className="flex items-center gap-2">
              <Phone size={16} className="text-gold" />
              +62 812-3456-7890
            </p>
            <p className="flex items-center gap-2">
              <Mail size={16} className="text-gold" />
              Bapasoku@gmail.com
            </p>
          </div>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-3 text-gold">Media Sosial</h3>
          <div className="flex gap-3">
            {[
              {
                icon: <Facebook size={18} />,
                label: "Facebook",
                href: "https://www.facebook.com/Bapasoku/",
              },
              {
                icon: <Instagram size={18} />,
                label: "Instagram",
                href: "https://www.instagram.com/bapas_oku/?hl=id",
              },
              {
                icon: <Youtube size={18} />,
                label: "YouTube",
                href: "https://www.youtube.com/@bapasokuinduk3223",
              },
            ].map((s, i) => (
              <a
                key={i}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-navy-light/50 flex items-center justify-center text-primary-foreground/70 hover:bg-gold hover:text-navy-dark transition-colors"
                title={s.label}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-navy-light/30 pt-5 text-center text-xs text-primary-foreground/55">
        (c) 2026 Bapas Kelas II OKU Induk. Kementerian Imigrasi dan
        Pemasyarakatan.
      </div>
    </div>
  </footer>
);

export default Footer;
