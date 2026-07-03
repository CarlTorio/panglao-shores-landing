import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, type ReactNode } from "react";
import {
  Waves,
  UtensilsCrossed,
  BedDouble,
  Compass,
  Phone,
  Facebook,
  ArrowRight,
  ChevronDown,
  MapPin,
} from "lucide-react";
import heroBeach from "@/assets/hero-beach.jpg";
import dining from "@/assets/dining.jpg";
import room from "@/assets/room.jpg";
import islandHopping from "@/assets/island-hopping.jpg";
import tourChocolateHills from "@/assets/tour-chocolate-hills.jpg";
import tourTarsier from "@/assets/tour-tarsier.jpg";
import tourLoboc from "@/assets/tour-loboc.jpg";
import tourBilar from "@/assets/tour-bilar.jpg";
import tourBaclayon from "@/assets/tour-baclayon.jpg";
import tourBloodCompact from "@/assets/tour-blood-compact.jpg";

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

function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "article" | "li" | "header";
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            el.style.transitionDelay = `${delay}ms`;
            el.classList.add("reveal-in");
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [delay]);
  return (
    // @ts-expect-error dynamic tag
    <Tag ref={ref} className={`reveal ${className}`}>
      {children}
    </Tag>
  );
}

/* Curved divider — put at top or bottom of section */
function CurveDivider({
  fill,
  flip = false,
  className = "",
}: {
  fill: string;
  flip?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`pointer-events-none relative -mb-px w-full leading-[0] ${className}`}
      style={{ transform: flip ? "rotate(180deg)" : undefined }}
      aria-hidden
    >
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className="block h-[60px] w-full md:h-[90px]"
      >
        <path
          d="M0,32 C240,90 480,0 720,32 C960,64 1200,90 1440,40 L1440,90 L0,90 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

function DiagonalDivider({ fill, className = "" }: { fill: string; className?: string }) {
  return (
    <div className={`pointer-events-none w-full leading-[0] ${className}`} aria-hidden>
      <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="block h-[40px] w-full md:h-[60px]">
        <polygon points="0,60 1440,0 1440,60" fill={fill} />
      </svg>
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

      {/* ================= HERO ================= */}
      <section className="relative h-[100svh] min-h-[680px] w-full overflow-hidden">
        <img
          src={heroBeach}
          alt="Beachfront at Onboard Panglao Beach Resort at golden hour"
          width={1920}
          height={1280}
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/* Ocean teal → transparent overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(93,139,137,0.55) 0%, rgba(93,139,137,0.15) 35%, rgba(74,52,39,0.15) 60%, rgba(74,52,39,0.75) 100%)",
          }}
        />

        {/* Top-left headline */}
        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-between px-6 pt-32 pb-16 md:px-12 md:pt-40 md:pb-24">
          <div>
            <Reveal delay={100}>
              <span className="inline-flex items-center gap-2 rounded-full border border-cream/40 bg-cream/10 px-4 py-2 text-[10px] uppercase tracking-[0.28em] text-cream backdrop-blur-md">
                Front Beach · Bar & Restaurant · Rooms · Bohol Tours
              </span>
            </Reveal>
            <Reveal delay={220}>
              <h1 className="mt-8 max-w-4xl text-5xl font-extralight leading-[1.02] text-cream md:text-7xl lg:text-[5.5rem]">
                Onboard Panglao<br />Beach Resort
              </h1>
            </Reveal>
            <Reveal delay={340}>
              <p className="mt-6 max-w-xl text-lg font-light text-cream/90 md:text-xl">
                Your affordable & hassle-free beachfront escape in Bohol.
              </p>
            </Reveal>
          </div>

          {/* Glassmorphism CTA card — lower right */}
          <Reveal delay={480} className="ml-auto w-full max-w-md">
            <div
              className="rounded-2xl border border-cream/30 p-6 shadow-[var(--shadow-lift)] md:p-7"
              style={{
                background: "rgba(239, 231, 206, 0.15)",
                backdropFilter: "blur(18px) saturate(140%)",
              }}
            >
              <div className="text-[10px] uppercase tracking-[0.3em] text-cream/80">
                Reserve your stay
              </div>
              <p className="mt-3 text-base font-light leading-relaxed text-cream/95">
                Message us on Facebook to check availability, packages, and the best rates for your dates.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={FB_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-terracotta px-6 py-3.5 text-sm font-medium tracking-wide text-cream shadow-[var(--shadow-glow)] transition hover:brightness-110"
                >
                  Book via Facebook
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </a>
                <a
                  href="#packages"
                  className="inline-flex flex-1 items-center justify-center rounded-xl border border-cream/60 px-6 py-3.5 text-sm font-medium tracking-wide text-cream transition hover:bg-cream/10"
                >
                  View Packages
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 scroll-bob text-cream/80">
          <div className="flex flex-col items-center gap-2">
            <span className="text-[10px] uppercase tracking-[0.35em]">Scroll</span>
            <ChevronDown className="h-4 w-4" />
          </div>
        </div>
      </section>

      {/* ================= ABOUT (asymmetric: image L, text R) ================= */}
      <section className="relative bg-cream px-6 pt-28 pb-32 md:pt-40 md:pb-48">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-5">
            <div className="relative">
              <div className="overflow-hidden rounded-2xl shadow-[var(--shadow-lift)]">
                <img
                  src={dining}
                  alt="Beachfront restaurant terrace at sunset"
                  width={1200}
                  height={1400}
                  loading="lazy"
                  className="h-[480px] w-full object-cover md:h-[560px]"
                />
              </div>
              {/* floating chip overlapping */}
              <div className="absolute -bottom-8 -right-4 hidden rounded-2xl bg-teak px-6 py-4 text-cream shadow-[var(--shadow-lift)] md:block">
                <div className="text-[10px] uppercase tracking-[0.3em] text-cream/70">Location</div>
                <div className="mt-1 flex items-center gap-2 text-sm font-light">
                  <MapPin className="h-3.5 w-3.5" /> Panglao Island, Bohol
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="flex flex-col justify-center lg:col-span-7">
            <span className="text-[11px] uppercase tracking-[0.35em] text-teak/60">— Welcome —</span>
            <h2 className="mt-6 text-4xl font-light leading-tight md:text-6xl">
              A quiet retreat<br />where the tide meets the terrace.
            </h2>
            <p className="mt-8 max-w-xl text-lg font-light leading-relaxed text-teak/80 md:text-xl">
              Tucked along Panglao's front beach, our resort is a quiet retreat where the tide meets the terrace. Wake to the sound of the sea, dine steps from the shore, and let Bohol's countryside unfold at your pace — all with the warm, unhurried hospitality of home.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Curved divider into rocky-tinted services */}
      <CurveDivider fill="#c9c5b4" />

      {/* ================= SERVICES (bento grid, rocky tint bg) ================= */}
      <section
        className="relative px-6 pt-24 pb-32 md:pt-32 md:pb-48"
        style={{ backgroundColor: "#c9c5b4" }}
      >
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="mb-16 flex flex-col items-start md:flex-row md:items-end md:justify-between">
              <div>
                <span className="text-[11px] uppercase tracking-[0.35em] text-teak/60">Stay & Experience</span>
                <h2 className="mt-4 text-4xl font-light md:text-5xl">What awaits you</h2>
              </div>
              <p className="mt-4 max-w-sm text-sm font-light text-teak/70 md:mt-0">
                A handful of thoughtfully arranged experiences — designed so nothing between you and the sea feels like effort.
              </p>
            </div>
          </Reveal>

          {/* Bento grid */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-6 md:gap-6 auto-rows-[220px]">
            {/* Front Beach — large */}
            <Reveal delay={0} className="md:col-span-4 md:row-span-2">
              <ServiceCard
                icon={<Waves className="h-6 w-6 text-cream" strokeWidth={1.5} />}
                badgeBg="var(--ocean)"
                title="Resort Front Beach"
                text="Direct access to soft white sand and calm turquoise water, moments from your room."
                large
              />
            </Reveal>

            {/* Bar */}
            <Reveal delay={100} className="md:col-span-2">
              <ServiceCard
                icon={<UtensilsCrossed className="h-5 w-5 text-cream" strokeWidth={1.5} />}
                badgeBg="var(--terracotta)"
                title="Bar & Restaurant"
                text="Beachfront dining, cold drinks, and local Filipino flavors."
              />
            </Reveal>

            {/* Rooms */}
            <Reveal delay={200} className="md:col-span-2">
              <ServiceCard
                icon={<BedDouble className="h-5 w-5 text-cream" strokeWidth={1.5} />}
                badgeBg="var(--ocean)"
                title="Room Accommodations"
                text="Comfortable, restful rooms designed for slow mornings."
              />
            </Reveal>

            {/* Tour package — wide */}
            <Reveal delay={300} className="md:col-span-6">
              <ServiceCard
                icon={<Compass className="h-5 w-5 text-cream" strokeWidth={1.5} />}
                badgeBg="var(--terracotta)"
                title="Bohol Tour + Room Package"
                text="Bundled countryside tours paired with your beachfront stay — one booking, everything handled."
                wide
              />
            </Reveal>
          </div>
        </div>
      </section>

      <DiagonalDivider fill="#c9c5b4" className="bg-cream" />

      {/* ================= FEATURED PACKAGE ================= */}
      <section id="packages" className="bg-cream px-6 pt-16 pb-32 md:pt-24 md:pb-48">
        <Reveal>
          <div
            className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl px-8 py-20 text-center shadow-[var(--shadow-lift)] md:px-20 md:py-28"
            style={{ background: "var(--gradient-ocean)" }}
          >
            <div className="absolute inset-0 bg-dune opacity-60" />
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-terracotta/25 blur-3xl" />
            <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-cream/25 blur-3xl" />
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
                className="group mt-10 inline-flex items-center gap-3 rounded-xl bg-terracotta px-10 py-5 text-base font-medium tracking-wide text-cream shadow-[var(--shadow-glow)] transition hover:brightness-110 hover:shadow-[0_30px_80px_-20px_rgba(176,99,46,0.75)]"
              >
                Inquire Now
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ================= COUNTRYSIDE (image-forward cards) ================= */}
      <section
        className="relative px-6 pt-24 pb-32 md:pt-32 md:pb-48"
        style={{ backgroundColor: "#c9c5b4" }}
      >
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="mb-16 max-w-2xl">
              <span className="text-[11px] uppercase tracking-[0.35em] text-teak/60">Bohol Countryside</span>
              <h2 className="mt-4 text-4xl font-light leading-tight md:text-5xl">Countryside Tour Highlights</h2>
              <p className="mt-4 text-base font-light text-teak/70">
                Six curated stops that capture the soul of Bohol — hills, wildlife, river, and heritage.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { name: "Chocolate Hills", img: tourChocolateHills, accent: "var(--terracotta)" },
              { name: "Philippine Tarsier Sanctuary", img: tourTarsier, accent: "var(--ocean)" },
              { name: "Loboc River Cruise", img: tourLoboc, accent: "var(--terracotta)" },
              { name: "Bilar Man-Made Forest", img: tourBilar, accent: "var(--ocean)" },
              { name: "Baclayon Church", img: tourBaclayon, accent: "var(--terracotta)" },
              { name: "Blood Compact Shrine", img: tourBloodCompact, accent: "var(--ocean)" },
            ].map((t, i) => (
              <Reveal key={t.name} delay={i * 90}>
                <article
                  className="group h-full overflow-hidden rounded-2xl bg-cream-soft shadow-[var(--shadow-soft)] transition duration-500 hover:-translate-y-2 hover:shadow-[var(--shadow-lift)]"
                  style={{ borderLeft: `3px solid ${t.accent}` }}
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={t.img}
                      alt={t.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-teak/40 to-transparent" />
                  </div>
                  <div className="flex items-center justify-between px-6 py-5">
                    <h3 className="text-base font-normal text-teak">{t.name}</h3>
                    <MapPin className="h-4 w-4" style={{ color: t.accent }} strokeWidth={1.5} />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CurveDivider fill="#c9c5b4" flip />

      {/* ================= ISLAND HOPPING (asymmetric: text L, image R, with overlap) ================= */}
      <section className="bg-cream px-6 pt-28 pb-40 md:pt-40 md:pb-56">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <span className="text-[11px] uppercase tracking-[0.35em] text-teak/60">On the Water</span>
            <h2 className="mt-6 text-4xl font-light leading-tight md:text-6xl">
              Private Panglao<br />Island Hopping
            </h2>
            <p className="mt-8 max-w-lg text-lg font-light leading-relaxed text-teak/80">
              Dolphin Watching · Balicasag Island · Virgin Island — the perfect spot to walk in shallow waters and take stunning photos.
            </p>

            <div className="mt-10 rounded-2xl border border-teak/10 bg-rocky/25 p-6 md:p-7">
              <div className="text-[11px] uppercase tracking-[0.3em] text-teak/70">💡 Traveler Tip</div>
              <p className="mt-3 text-sm font-light leading-relaxed text-teak/85 md:text-base">
                We suggest booking a private boat or car if you need to be back by a specific time. Shared boats require the whole group to travel together — everyone waits for the slowest passengers.
              </p>
            </div>
          </Reveal>

          <Reveal delay={150} className="relative lg:col-span-6">
            <div className="overflow-hidden rounded-3xl shadow-[var(--shadow-lift)]">
              <img
                src={islandHopping}
                alt="Bangka boat on turquoise water near Balicasag Island"
                width={1600}
                height={1200}
                loading="lazy"
                className="h-[420px] w-full object-cover md:h-[560px]"
              />
            </div>
            {/* Floating overlapping room image */}
            <div className="absolute -bottom-16 -left-6 hidden w-56 overflow-hidden rounded-2xl border-4 border-cream shadow-[var(--shadow-lift)] md:block lg:-left-16 lg:w-64">
              <img
                src={room}
                alt="Boutique beachfront room"
                loading="lazy"
                className="h-40 w-full object-cover lg:h-48"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= CONTACT (teak + grain + dune texture) ================= */}
      <section className="relative overflow-hidden bg-teak px-6 py-32 text-center md:py-48">
        <div className="absolute inset-0 bg-dune opacity-100" />
        <div className="absolute inset-0 bg-grain opacity-40" />
        <div className="absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-terracotta/20 blur-3xl" />

        <Reveal className="relative">
          <span className="text-[11px] uppercase tracking-[0.35em] text-cream/60">Get in Touch</span>
          <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-extralight leading-tight text-cream md:text-6xl">
            Ready to book your getaway?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base font-light leading-relaxed text-cream/80 md:text-lg">
            Message us for more info — we're happy to help plan your perfect Bohol trip.
          </p>

          <div className="mx-auto mt-12 flex max-w-md flex-col gap-3 text-cream/90">
            <a
              href="tel:+639244138004"
              className="flex items-center justify-center gap-3 text-base font-light hover:text-cream"
            >
              <span aria-hidden>📱</span> 0924 413 8004
            </a>
            <a
              href="tel:+639959401799"
              className="flex items-center justify-center gap-3 text-base font-light hover:text-cream"
            >
              <span aria-hidden>☎️</span> +63 995 940 1799
            </a>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <a
              href={FB_URL}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-3 rounded-xl bg-terracotta px-10 py-5 text-base font-medium tracking-wide text-cream shadow-[var(--shadow-glow)] transition hover:brightness-110 hover:shadow-[0_30px_80px_-20px_rgba(176,99,46,0.8)]"
            >
              <Facebook className="h-4 w-4" />
              Message us on Facebook
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
            <a
              href="tel:+639244138004"
              className="inline-flex items-center gap-3 rounded-xl border border-cream/50 px-10 py-5 text-base font-medium tracking-wide text-cream transition hover:bg-cream/10"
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

function ServiceCard({
  icon,
  badgeBg,
  title,
  text,
  large = false,
  wide = false,
}: {
  icon: ReactNode;
  badgeBg: string;
  title: string;
  text: string;
  large?: boolean;
  wide?: boolean;
}) {
  return (
    <div className="group flex h-full flex-col justify-between rounded-2xl bg-cream-soft p-7 shadow-[var(--shadow-soft)] transition duration-500 hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[var(--shadow-lift)] md:p-8">
      <div
        className="flex h-12 w-12 items-center justify-center rounded-full shadow-[var(--shadow-soft)] transition group-hover:scale-110"
        style={{ backgroundColor: badgeBg }}
      >
        {icon}
      </div>
      <div className="mt-8">
        <h3
          className={`font-normal text-teak ${large ? "text-2xl md:text-3xl" : wide ? "text-xl md:text-2xl" : "text-lg"}`}
        >
          {title}
        </h3>
        <p className={`mt-3 font-light leading-relaxed text-teak/70 ${large || wide ? "max-w-md text-base" : "text-sm"}`}>
          {text}
        </p>
      </div>
    </div>
  );
}
