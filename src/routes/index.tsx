import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, type ReactNode } from "react";
import {
  Waves,
  UtensilsCrossed,
  BedDouble,
  Compass,
  Mountain,
  Trees,
  Ship,
  Church,
  Handshake,
  Squirrel,
  Phone,
  Facebook,
  ArrowRight,
} from "lucide-react";
import heroBeach from "@/assets/hero-beach.jpg";

const FB_URL = "https://facebook.com/OnboardPanglaoBeachResort";

export const Route = createFileRoute("/")({
  component: Landing,
  head: () => ({
    meta: [
      { property: "og:image", content: heroBeach },
      { name: "twitter:image", content: heroBeach },
    ],
  }),
});

function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            el.style.animationDelay = `${delay}ms`;
            el.classList.add("fade-in-up");
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [delay]);
  return (
    <div ref={ref} className={className} style={{ opacity: 0 }}>
      {children}
    </div>
  );
}

function Landing() {
  return (
    <main className="min-h-screen bg-cream text-teak">
      {/* NAV */}
      <header className="absolute top-0 left-0 right-0 z-30">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 md:px-12 md:py-8">
          <div className="text-cream">
            <div className="text-[10px] uppercase tracking-[0.35em] opacity-80">Panglao · Bohol</div>
            <div className="mt-1 text-lg font-light tracking-wide">Onboard</div>
          </div>
          <a
            href={FB_URL}
            target="_blank"
            rel="noreferrer"
            className="hidden text-[11px] uppercase tracking-[0.3em] text-cream/90 transition hover:text-cream md:inline-flex"
          >
            Book via Facebook
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="relative h-[100svh] min-h-[640px] w-full overflow-hidden">
        <img
          src={heroBeach}
          alt="Beachfront at Onboard Panglao Beach Resort at golden hour"
          width={1920}
          height={1280}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ background: "var(--gradient-hero)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-teak/60 via-transparent to-transparent" />

        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-20 md:px-12 md:pb-28">
          <Reveal delay={100}>
            <span className="inline-flex items-center gap-2 rounded-full border border-cream/40 bg-cream/10 px-4 py-2 text-[10px] uppercase tracking-[0.28em] text-cream backdrop-blur-sm">
              Front Beach · Bar & Restaurant · Rooms · Bohol Tours
            </span>
          </Reveal>
          <Reveal delay={250}>
            <h1 className="mt-8 max-w-4xl text-5xl font-extralight leading-[1.05] text-cream md:text-7xl lg:text-[5.5rem]">
              Onboard Panglao<br />Beach Resort
            </h1>
          </Reveal>
          <Reveal delay={400}>
            <p className="mt-6 max-w-xl text-lg font-light text-cream/90 md:text-xl">
              Your affordable & hassle-free beachfront escape in Bohol.
            </p>
          </Reveal>
          <Reveal delay={550}>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={FB_URL}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-3 rounded-full bg-terracotta px-8 py-4 text-sm font-medium tracking-wide text-cream shadow-[var(--shadow-soft)] transition hover:bg-terracotta/90 hover:shadow-[var(--shadow-lift)]"
              >
                Book via Facebook
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </a>
              <a
                href="#packages"
                className="inline-flex items-center gap-3 rounded-full border border-cream/60 px-8 py-4 text-sm font-medium tracking-wide text-cream transition hover:bg-cream/10"
              >
                View Packages
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ABOUT */}
      <section className="mx-auto max-w-3xl px-6 py-28 text-center md:py-40">
        <Reveal>
          <div className="mb-6 text-[11px] uppercase tracking-[0.35em] text-teak/60">— Welcome —</div>
          <p className="text-2xl font-light leading-relaxed text-teak md:text-3xl md:leading-relaxed">
            Tucked along Panglao's front beach, our resort is a quiet retreat where the tide meets the terrace. Wake to the sound of the sea, dine steps from the shore, and let Bohol's countryside unfold at your pace — all with the warm, unhurried hospitality of home.
          </p>
        </Reveal>
      </section>

      {/* SERVICES */}
      <section className="mx-auto max-w-7xl px-6 pb-28 md:pb-40">
        <Reveal>
          <div className="mb-16 flex flex-col items-center text-center">
            <span className="text-[11px] uppercase tracking-[0.35em] text-teak/60">Stay & Experience</span>
            <h2 className="mt-4 text-4xl font-light md:text-5xl">What awaits you</h2>
          </div>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Waves, title: "Resort Front Beach", text: "Direct access to soft white sand and calm turquoise water." },
            { icon: UtensilsCrossed, title: "Bar & Restaurant", text: "Beachfront dining, cold drinks, and local Filipino flavors." },
            { icon: BedDouble, title: "Room Accommodations", text: "Comfortable, restful rooms designed for slow mornings." },
            { icon: Compass, title: "Tour + Room Package", text: "Bundled countryside tours with your beachfront stay." },
          ].map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 100}>
              <div className="group h-full rounded-2xl bg-card p-8 shadow-[var(--shadow-soft)] transition duration-500 hover:-translate-y-2 hover:shadow-[var(--shadow-lift)]">
                <Icon className="h-8 w-8 text-ocean" strokeWidth={1.25} />
                <h3 className="mt-8 text-xl font-normal text-teak">{title}</h3>
                <p className="mt-3 text-sm font-light leading-relaxed text-teak/70">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FEATURED PACKAGE */}
      <section id="packages" className="px-6 pb-28 md:pb-40">
        <Reveal>
          <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-ocean px-8 py-20 text-center shadow-[var(--shadow-lift)] md:px-20 md:py-28">
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-terracotta/20 blur-3xl" />
            <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-cream/20 blur-3xl" />
            <div className="relative">
              <span className="text-[11px] uppercase tracking-[0.35em] text-cream/80">Signature Package</span>
              <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-extralight leading-tight text-cream md:text-6xl">
                Affordable & Hassle-Free<br />Bohol Tour + Room
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-base font-light leading-relaxed text-cream/90 md:text-lg">
                Everything you need for the perfect Bohol getaway — beachfront stay paired with a guided countryside adventure.
              </p>
              <a
                href={FB_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-10 inline-flex items-center gap-3 rounded-full bg-terracotta px-8 py-4 text-sm font-medium tracking-wide text-cream transition hover:bg-terracotta/90"
              >
                Inquire Now
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      {/* COUNTRYSIDE TOUR */}
      <section className="mx-auto max-w-7xl px-6 pb-28 md:pb-40">
        <Reveal>
          <div className="mb-16 flex flex-col items-center text-center">
            <span className="text-[11px] uppercase tracking-[0.35em] text-teak/60">Bohol Countryside</span>
            <h2 className="mt-4 text-4xl font-light md:text-5xl">Countryside Tour Highlights</h2>
          </div>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: Mountain, name: "Chocolate Hills" },
            { icon: Squirrel, name: "Philippine Tarsier Sanctuary" },
            { icon: Ship, name: "Loboc River Cruise" },
            { icon: Trees, name: "Bilar Man-Made Forest" },
            { icon: Church, name: "Baclayon Church" },
            { icon: Handshake, name: "Blood Compact Shrine" },
          ].map(({ icon: Icon, name }, i) => (
            <Reveal key={name} delay={i * 60}>
              <div className="flex items-center gap-5 rounded-xl border border-teak/10 bg-card/60 px-6 py-6 transition hover:border-ocean/40 hover:bg-card">
                <Icon className="h-6 w-6 flex-none text-terracotta" strokeWidth={1.25} />
                <span className="text-base font-normal text-teak">{name}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ISLAND HOPPING */}
      <section className="px-6 pb-28 md:pb-40">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <div className="rounded-3xl bg-coastal/90 p-10 md:p-20">
              <span className="text-[11px] uppercase tracking-[0.35em] text-cream/80">On the Water</span>
              <h2 className="mt-4 text-4xl font-extralight text-cream md:text-5xl">
                Private Panglao Island Hopping
              </h2>
              <p className="mt-6 max-w-2xl text-base font-light leading-relaxed text-cream/90 md:text-lg">
                Dolphin Watching · Balicasag Island · Virgin Island — the perfect spot to walk in shallow waters and take stunning photos.
              </p>

              <div className="mt-10 rounded-2xl bg-rocky/40 p-6 backdrop-blur-sm md:p-8">
                <div className="text-[11px] uppercase tracking-[0.3em] text-cream/90">💡 Traveler Tip</div>
                <p className="mt-3 text-sm font-light leading-relaxed text-cream/95 md:text-base">
                  We suggest booking a private boat or car if you need to be back by a specific time. Shared boats require the whole group to travel together — everyone waits for the slowest passengers.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CONTACT */}
      <section className="bg-teak px-6 py-28 text-center md:py-40">
        <Reveal>
          <span className="text-[11px] uppercase tracking-[0.35em] text-cream/60">Get in Touch</span>
          <h2 className="mx-auto mt-6 max-w-2xl text-4xl font-extralight text-cream md:text-6xl">
            Ready to book your getaway?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base font-light leading-relaxed text-cream/80 md:text-lg">
            Message us for more info — we're happy to help plan your perfect Bohol trip.
          </p>

          <div className="mx-auto mt-12 flex max-w-md flex-col gap-3 text-cream/90">
            <div className="flex items-center justify-center gap-3 text-base font-light">
              <span aria-hidden>📱</span>
              <a href="tel:+639244138004" className="hover:text-cream">0924 413 8004</a>
            </div>
            <div className="flex items-center justify-center gap-3 text-base font-light">
              <span aria-hidden>☎️</span>
              <a href="tel:+639959401799" className="hover:text-cream">+63 995 940 1799</a>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <a
              href={FB_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 rounded-full bg-terracotta px-8 py-4 text-sm font-medium tracking-wide text-cream transition hover:bg-terracotta/90"
            >
              <Facebook className="h-4 w-4" />
              Message us on Facebook
            </a>
            <a
              href="tel:+639244138004"
              className="inline-flex items-center gap-3 rounded-full border border-cream/50 px-8 py-4 text-sm font-medium tracking-wide text-cream transition hover:bg-cream/10"
            >
              <Phone className="h-4 w-4" />
              Call Now
            </a>
          </div>
        </Reveal>
      </section>

      {/* FOOTER */}
      <footer className="bg-cream px-6 py-14 text-teak">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
          <div>
            <div className="text-[10px] uppercase tracking-[0.35em] text-teak/60">Panglao · Bohol</div>
            <div className="mt-1 text-lg font-light">Onboard Panglao Beach Resort</div>
          </div>
          <div className="flex flex-col items-center gap-2 text-xs font-light text-teak/70 md:items-end">
            <a
              href={FB_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-teak hover:text-terracotta"
            >
              <Facebook className="h-3.5 w-3.5" />
              Facebook
            </a>
            <div>0924 413 8004 · +63 995 940 1799</div>
            <div>© 2026 Onboard Panglao Beach Resort. All rights reserved.</div>
          </div>
        </div>
      </footer>
    </main>
  );
}
