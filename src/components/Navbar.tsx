import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const LINKS = [
  { label: "About", href: "#resort-life" },
  { label: "Services", href: "#packages" },
  { label: "Packages", href: "#packages" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-cream/95 backdrop-blur-md shadow-[0_2px_20px_-10px_rgba(74,52,39,0.35)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-12 md:py-5">
        <a
          href="#top"
          className={`text-base font-extrabold tracking-tight md:text-lg ${
            scrolled ? "text-teak" : "text-white"
          }`}
          style={!scrolled ? { textShadow: "0 2px 8px rgba(74,52,39,0.5)" } : undefined}
        >
          ONBOARD PANGLAO
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className={`text-xs font-bold uppercase tracking-[0.14em] transition ${
                scrolled ? "text-teak hover:text-ocean" : "text-white hover:text-cream"
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className={`md:hidden ${scrolled ? "text-teak" : "text-white"}`}
        >
          {open ? <Menu className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden">
          <div className="mx-4 mb-3 rounded-xl bg-cream/98 backdrop-blur-md p-4 shadow-lg">
            <div className="flex flex-col">
              {LINKS.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="px-3 py-3 text-sm font-bold uppercase tracking-[0.14em] text-teak hover:text-ocean"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
