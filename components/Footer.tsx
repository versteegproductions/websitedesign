import { Github, Linkedin, Instagram, Twitter } from "lucide-react";

const navLinks = [
  { label: "Diensten", href: "#diensten" },
  { label: "Werk", href: "#werk" },
  { label: "Werkwijze", href: "#werkwijze" },
  { label: "Over ons", href: "#over" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  { icon: Github, href: "[GITHUB]", label: "GitHub" },
  { icon: Linkedin, href: "[LINKEDIN]", label: "LinkedIn" },
  { icon: Instagram, href: "[INSTAGRAM]", label: "Instagram" },
  { icon: Twitter, href: "[TWITTER]", label: "Twitter / X" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/5 pt-16 pb-10 px-6">
      {/* Top glow */}
      <div
        className="absolute top-0 inset-x-0 h-px"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(59,91,255,0.4), rgba(168,85,247,0.4), transparent)",
        }}
        aria-hidden
      />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <a href="#" className="font-display font-bold text-2xl text-white tracking-tight">
              <span className="text-gradient">[BEDRIJF</span>
              <span className="text-white">NAAM]</span>
            </a>
            <p className="text-slate-500 text-sm mt-3 leading-relaxed max-w-xs">
              Premium webdesign bureau gespecialiseerd in strakke, conversiegerichte
              websites voor ambitieuze bedrijven.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.15em] uppercase text-slate-500 mb-4">
              Navigatie
            </h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-400 text-sm hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.15em] uppercase text-slate-500 mb-4">
              Contact
            </h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <a href="mailto:[E-MAIL]" className="hover:text-white transition-colors">
                  [E-MAIL]
                </a>
              </li>
              <li>[TELEFOON]</li>
              <li>Nederland</li>
            </ul>

            {/* Socials */}
            <div className="flex gap-3 mt-6">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="p-2.5 rounded-lg glass border border-white/5 text-slate-400 hover:text-white hover:border-electric/30 transition-all duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600">
          <p>© {year} [BEDRIJFSNAAM]. Alle rechten voorbehouden.</p>
          <p>Gebouwd met Next.js, Tailwind CSS & Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}
