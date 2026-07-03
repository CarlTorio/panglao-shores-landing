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
  Mountain,
  Trees,
  Ship,
  Church,
  Handshake,
  Squirrel,
} from "lucide-react";
import heroPanglao from "@/assets/hero-panglao.jpg";
import entrance from "@/assets/entrance.jpg";
import momentGroup from "@/assets/moment-group.jpg";
import momentHeartDay from "@/assets/moment-heart-day.jpg";
import momentHeartNight from "@/assets/moment-heart-night.jpg";
import momentWelcome from "@/assets/moment-welcome.jpg";
import dining from "@/assets/dining.jpg";
import room from "@/assets/room.jpg";
import foodSeafood from "@/assets/food-seafood.jpg";
import foodBohol from "@/assets/food-bohol.jpg";
import starfish from "@/assets/starfish.jpg";
import underwaterTurtle from "@/assets/underwater-turtle.jpg";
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
      { property: "og:image", content: heroPanglao },
      { name: "twitter:image", content: heroPanglao },
    ],
  }),
});

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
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
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [delay]);
  return (
    <div ref={ref} className={`reveal ${className}`}>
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
            <div className="eyebrow opacity-90">Panglao · Bohol</div>
            <div className="mt-1 text-lg font-extrabold tracking-tight">ONBOARD</div>
          </div>
          <a
            href={FB_URL}
            target="_blank"
            rel="noreferrer"
            className="hidden eyebrow text-cream/90 transition hover:text-cream md:inline-flex"
          >
            Book via Facebook →
          </a>
        </div>
      </header>

      {/* ============ 1. HERO ============ */}
      <section className="relative h-[100svh] min-h-[680px] w-full overflow-hidden">
        <img
          src={heroPanglao}
          alt="Panglao beach with traditional boats on turquoise water"
          width={1920}
          height={1200}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(93,139,137,0.55) 0%, rgba(93,139,137,0.15) 35%, rgba(74,52,39,0.15) 60%, rgba(74,52,39,0.8) 100%)",
          }}
        />

        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-16 md:px-12 md:pb-24">
          <Reveal delay={100}>
            <div className="eyebrow text-cream">Onboard Panglao Beach Resort</div>
          </Reveal>
          <Reveal delay={220}>
            <h1 className="mt-6 max-w-4xl text-[44px] leading-[1.02] text-cream md:text-[68px] lg:text-[84px]">
              Your Beach Escape<br />Starts Here.
            </h1>
          </Reveal>
          <Reveal delay={340}>
            <p className="mt-6 max-w-xl text-base text-cream/90 md:text-lg">
              Affordable, hassle-free, and steps from the shore in Panglao, Bohol.
            </p>
          </Reveal>
          <Reveal delay={460}>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={FB_URL}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-3 rounded-xl bg-terracotta px-8 py-4 text-sm font-bold uppercase tracking-[0.15em] text-white shadow-[var(--shadow-glow)] transition hover:brightness-110"
              >
                Book via Facebook
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </a>
              <a
                href="#packages"
                className="inline-flex items-center gap-3 rounded-xl border-2 border-cream/70 px-8 py-4 text-sm font-bold uppercase tracking-[0.15em] text-cream transition hover:bg-cream/10"
              >
                View Packages
              </a>
            </div>
          </Reveal>
        </div>

        <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 scroll-bob text-cream/85">
          <div className="flex flex-col items-center gap-2">
            <span className="eyebrow">Scroll</span>
            <ChevronDown className="h-4 w-4" />
          </div>
        </div>
      </section>

      {/* ============ 2. ABOUT ============ */}
      <section className="bg-cream px-6 py-28 text-center md:py-40">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <div className="eyebrow text-terracotta">About Us</div>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-6 text-4xl md:text-6xl">
              A beachfront escape<br />made for real relaxation.
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mx-auto mt-8 max-w-xl text-base text-teak/80 md:text-lg">
              Onboard Panglao is a small, family-run resort on Bohol's front beach — a quiet corner of the island built around slow mornings, warm hospitality, and everything you actually need for a great trip. No pretense. Just the sea, right there.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <a
              href="#resort-life"
              className="mt-10 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-terracotta hover:text-teak"
            >
              Discover More <ArrowRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>
      </section>

      {/* ============ 3. THE RESORT LIFE (image L, text R) ============ */}
      <section id="resort-life" className="relative bg-cream px-6 pb-32 md:pb-48">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl shadow-[var(--shadow-lift)]">
              <img
                src={entrance}
                alt="Wooden tiki gate entrance to Onboard Panglao"
                width={1200}
                height={1400}
                loading="lazy"
                className="h-[480px] w-full object-cover md:h-[620px]"
              />
            </div>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-6">
            <div className="eyebrow text-terracotta">The Onboard Experience</div>
            <h2 className="mt-6 text-4xl md:text-6xl">Your getaway,<br />your way.</h2>
            <p className="mt-8 max-w-lg text-base text-teak/80 md:text-lg">
              Wake up to ocean air, wander out to the front beach in flip-flops, take breakfast at the beachfront restaurant, and let the day unfold. Comfortable rooms, a laid-back bar, and Bohol's countryside tours all sit one message away.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4 max-w-md">
              {[
                { icon: Waves, label: "Front Beach" },
                { icon: UtensilsCrossed, label: "Bar & Restaurant" },
                { icon: BedDouble, label: "Comfortable Rooms" },
                { icon: Compass, label: "Bohol Tours" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-3 text-sm font-bold text-teak">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ocean text-white">
                    <Icon className="h-4 w-4" strokeWidth={2} />
                  </span>
                  {label}
                </div>
              ))}
            </div>
            <a
              href={FB_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-10 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-terracotta hover:text-teak"
            >
              Plan Your Stay <ArrowRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>
      </section>

      {/* ============ 4. STORY (text L, image R) ============ */}
      <section className="relative px-6 py-28 md:py-40" style={{ backgroundColor: "#c9c5b4" }}>
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-20">
          <Reveal className="order-2 lg:order-1 lg:col-span-6">
            <div className="eyebrow text-terracotta">Our Story</div>
            <h2 className="mt-6 text-4xl md:text-6xl">
              Rooted in Panglao,<br />built for connection.
            </h2>
            <p className="mt-8 max-w-lg text-base text-teak/80 md:text-lg">
              Onboard began as a home welcoming friends of friends — travelers who wanted the beach without the buffet queues. Years later, that spirit hasn't changed. Every stay still feels a little like being invited over: shared meals, familiar faces at the bar, and hosts who genuinely want to know how your day went.
            </p>
            <p className="mt-4 max-w-lg text-base text-teak/80 md:text-lg">
              That's the Filipino hospitality we grew up with — and it's the one thing we refuse to compromise on.
            </p>
          </Reveal>
          <Reveal delay={120} className="order-1 lg:order-2 lg:col-span-6">
            <div className="overflow-hidden rounded-2xl shadow-[var(--shadow-lift)]">
              <img
                src={momentGroup}
                alt="Guests at Onboard Panglao entrance"
                width={1200}
                height={900}
                loading="lazy"
                className="h-[420px] w-full object-cover md:h-[560px]"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ 5. SPECIAL PACKAGES ============ */}
      <section id="packages" className="bg-cream px-6 py-28 md:py-40">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
              <div>
                <div className="eyebrow text-terracotta">Special Packages</div>
                <h2 className="mt-4 text-4xl md:text-6xl">Curated to keep things easy.</h2>
              </div>
              <p className="max-w-sm text-base text-teak/70">
                Three ways to experience Onboard — pick one and we'll handle the rest, from arrival to your last sunset.
              </p>
            </div>
          </Reveal>

          <div className="mt-16 grid gap-6 md:grid-cols-3 md:gap-8">
            {[
              {
                img: foodSeafood,
                title: "Beach & Bar Package",
                text: "Rooms, breakfast, and beachfront dining credits — the essentials, sorted.",
              },
              {
                img: foodBohol,
                title: "Bohol Countryside Tour",
                text: "Chocolate Hills, Loboc, Tarsier sanctuary and heritage stops with a private guide.",
              },
              {
                img: room,
                title: "Room + Tour Package",
                text: "Stay with us and let us handle the countryside itinerary — one price, no fuss.",
              },
            ].map((p, i) => (
              <Reveal key={p.title} delay={i * 120}>
                <a
                  href={FB_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="group block h-full overflow-hidden rounded-2xl bg-cream-soft shadow-[var(--shadow-soft)] transition duration-500 hover:-translate-y-2 hover:shadow-[var(--shadow-lift)]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={p.img}
                      alt={p.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-teak/70 via-teak/10 to-transparent" />
                    <h3 className="absolute bottom-5 left-5 right-5 text-2xl font-extrabold text-white">
                      {p.title}
                    </h3>
                  </div>
                  <div className="p-7">
                    <p className="text-sm text-teak/80">{p.text}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-terracotta group-hover:text-teak">
                      View Details <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 6. MOMENTS GALLERY ============ */}
      <section className="px-6 py-28 md:py-40" style={{ backgroundColor: "#c9c5b4" }}>
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="max-w-2xl">
              <div className="eyebrow text-terracotta">Moments</div>
              <h2 className="mt-4 text-4xl md:text-6xl">Moments Worth<br />Remembering.</h2>
              <p className="mt-6 text-base text-teak/70">
                Small, warm scenes from around the resort — the kind guests keep going home with.
              </p>
            </div>
          </Reveal>

          <div className="mt-16 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4 auto-rows-[180px] md:auto-rows-[200px]">
            <MomentCard img={momentHeartDay} caption="The Heart at midday" className="col-span-2 row-span-2" />
            <MomentCard img={momentWelcome} caption="Welcome, in petals" />
            <MomentCard img={dining} caption="Sunset dinner service" />
            <MomentCard img={momentGroup} caption="Friends at the gate" className="col-span-2" />
            <MomentCard img={momentHeartNight} caption="After sundown glow" className="col-span-2 row-span-2" />
            <MomentCard img={starfish} caption="Right off the shore" />
            <MomentCard img={foodBohol} caption="A Filipino table" />
          </div>
        </div>
      </section>

      {/* ============ 7. TOUR HIGHLIGHTS ============ */}
      <section className="bg-cream px-6 py-28 md:py-40">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="max-w-2xl">
              <div className="eyebrow text-terracotta">Countryside</div>
              <h2 className="mt-4 text-4xl md:text-6xl">Explore Bohol's<br />Countryside.</h2>
              <p className="mt-6 text-base text-teak/70">
                Six stops that make up the classic Bohol day — hills, wildlife, river, and heritage.
              </p>
            </div>
          </Reveal>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { name: "Chocolate Hills", img: tourChocolateHills, accent: "var(--terracotta)", icon: Mountain },
              { name: "Philippine Tarsier Sanctuary", img: tourTarsier, accent: "var(--ocean)", icon: Squirrel },
              { name: "Loboc River Cruise", img: tourLoboc, accent: "var(--terracotta)", icon: Ship },
              { name: "Bilar Man-Made Forest", img: tourBilar, accent: "var(--ocean)", icon: Trees },
              { name: "Baclayon Church", img: tourBaclayon, accent: "var(--terracotta)", icon: Church },
              { name: "Blood Compact Shrine", img: tourBloodCompact, accent: "var(--ocean)", icon: Handshake },
            ].map((t, i) => (
              <Reveal key={t.name} delay={i * 80}>
                <article
                  className="group h-full overflow-hidden rounded-2xl bg-cream-soft shadow-[var(--shadow-soft)] transition duration-500 hover:-translate-y-2 hover:shadow-[var(--shadow-lift)]"
                  style={{ borderLeft: `4px solid ${t.accent}` }}
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={t.img}
                      alt={t.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-teak/50 to-transparent" />
                  </div>
                  <div className="flex items-center justify-between px-6 py-5">
                    <h3 className="text-lg font-extrabold text-teak">{t.name}</h3>
                    <t.icon className="h-5 w-5" style={{ color: t.accent }} strokeWidth={2} />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 8. ISLAND HOPPING ============ */}
      <section className="px-6 py-28 md:py-40" style={{ backgroundColor: "#c9c5b4" }}>
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-20">
            <Reveal className="lg:col-span-5">
              <div className="eyebrow text-terracotta">On The Water</div>
              <h2 className="mt-6 text-4xl md:text-6xl">
                Private Panglao<br />Island Hopping.
              </h2>
              <p className="mt-8 max-w-md text-base text-teak/80 md:text-lg">
                Dolphin Watching · Balicasag Island · Virgin Island — the perfect spot to walk in shallow waters and take stunning photos.
              </p>

              <div className="mt-10 rounded-2xl border-l-4 border-terracotta bg-rocky/30 p-6 md:p-7">
                <div className="eyebrow text-teak">💡 Traveler Tip</div>
                <p className="mt-3 text-sm font-semibold leading-relaxed text-teak md:text-base">
                  Book a private boat or car if you need to be back by a specific time. Shared boats travel as one group — everyone waits for the slowest passengers.
                </p>
              </div>
            </Reveal>

            <Reveal delay={140} className="lg:col-span-7">
              <div className="grid grid-cols-2 gap-4 md:gap-6">
                <div className="overflow-hidden rounded-2xl shadow-[var(--shadow-lift)]">
                  <img
                    src={underwaterTurtle}
                    alt="Sea turtle swimming near Balicasag"
                    width={1200}
                    height={900}
                    loading="lazy"
                    className="h-[280px] w-full object-cover md:h-[440px]"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl shadow-[var(--shadow-lift)] md:mt-16">
                  <img
                    src={starfish}
                    alt="Starfish in shallow turquoise water"
                    width={1200}
                    height={900}
                    loading="lazy"
                    className="h-[280px] w-full object-cover md:h-[440px]"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ 9. CONTACT (neon heart bg) ============ */}
      <section className="relative overflow-hidden px-6 py-32 text-center md:py-48">
        <img
          src={momentHeartNight}
          alt=""
          aria-hidden
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-teak/75" />

        <Reveal className="relative">
          <div className="eyebrow text-cream/80">Get in Touch</div>
          <h2 className="mx-auto mt-6 max-w-3xl text-4xl text-cream md:text-6xl">
            Ready to book<br />your getaway?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base text-cream/85 md:text-lg">
            Message us for more info — we're happy to help plan your perfect Bohol trip.
          </p>

          <div className="mx-auto mt-10 flex max-w-md flex-col gap-3 text-cream">
            <a href="tel:+639244138004" className="flex items-center justify-center gap-3 text-lg font-bold hover:text-terracotta">
              <span aria-hidden>📱</span> 0924 413 8004
            </a>
            <a href="tel:+639959401799" className="flex items-center justify-center gap-3 text-lg font-bold hover:text-terracotta">
              <span aria-hidden>☎️</span> +63 995 940 1799
            </a>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <a
              href={FB_URL}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-3 rounded-xl bg-terracotta px-10 py-5 text-sm font-bold uppercase tracking-[0.15em] text-white shadow-[var(--shadow-glow)] transition hover:brightness-110"
            >
              <Facebook className="h-4 w-4" />
              Message us on Facebook
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
            <a
              href="tel:+639244138004"
              className="inline-flex items-center gap-3 rounded-xl border-2 border-cream/60 px-10 py-5 text-sm font-bold uppercase tracking-[0.15em] text-cream transition hover:bg-cream/10"
            >
              <Phone className="h-4 w-4" />
              Call Now
            </a>
          </div>
        </Reveal>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="bg-teak px-6 py-16 text-cream">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="eyebrow text-cream/60">Panglao · Bohol</div>
            <div className="mt-2 text-2xl font-extrabold tracking-tight">ONBOARD PANGLAO</div>
            <p className="mt-4 max-w-sm text-sm text-cream/75">
              Your affordable, hassle-free beachfront escape — front beach, bar & restaurant, rooms, and Bohol tours.
            </p>
          </div>

          <div>
            <div className="eyebrow text-cream/60">Contact</div>
            <div className="mt-4 space-y-2 text-sm font-bold">
              <a href="tel:+639244138004" className="block hover:text-terracotta">0924 413 8004</a>
              <a href="tel:+639959401799" className="block hover:text-terracotta">+63 995 940 1799</a>
            </div>
          </div>

          <div>
            <div className="eyebrow text-cream/60">Follow Us</div>
            <a
              href={FB_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm font-bold hover:text-terracotta"
            >
              <Facebook className="h-4 w-4" />
              Facebook
            </a>
            <div className="mt-6 space-y-2 text-xs font-bold uppercase tracking-[0.15em] text-cream/70">
              <a href="#resort-life" className="block hover:text-cream">Experience</a>
              <a href="#packages" className="block hover:text-cream">Packages</a>
            </div>
          </div>
        </div>
        <div className="mx-auto mt-12 max-w-7xl border-t border-cream/15 pt-6 text-center text-xs text-cream/60">
          © 2026 Onboard Panglao Beach Resort. All rights reserved.
        </div>
      </footer>
    </main>
  );
}

function MomentCard({
  img,
  caption,
  className = "",
}: {
  img: string;
  caption: string;
  className?: string;
}) {
  return (
    <figure className={`group relative overflow-hidden rounded-2xl shadow-[var(--shadow-soft)] ${className}`}>
      <img
        src={img}
        alt={caption}
        loading="lazy"
        className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-teak/0 transition duration-500 group-hover:bg-teak/60" />
      <figcaption className="absolute inset-x-0 bottom-0 translate-y-4 p-5 text-sm font-extrabold uppercase tracking-[0.15em] text-cream opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
        {caption}
      </figcaption>
    </figure>
  );
}
