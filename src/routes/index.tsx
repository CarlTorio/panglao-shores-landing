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
  Star,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import heroPanglao from "@/assets/hero-panglao.jpg";
import heroHeart from "@/assets/hero-heart-landmark.jpg.asset.json";
import entrance from "@/assets/entrance.jpg";
import momentGroup from "@/assets/moment-group.jpg";
import momentHeartDay from "@/assets/moment-heart-day.jpg";
import momentHeartNight from "@/assets/moment-heart-night.jpg";

import dining from "@/assets/dining.jpg";
import room from "@/assets/room.jpg";
import foodSeafood from "@/assets/food-seafood.jpg";
import foodBohol from "@/assets/food-bohol.jpg";
import starfish from "@/assets/starfish.jpg";
import momentGroupEntrance from "@/assets/moment-group-entrance.png.asset.json";
import momentBeachPalms from "@/assets/moment-beach-palms.png.asset.json";
import momentWater from "@/assets/moment-water.png.asset.json";
import momentBeachWide from "@/assets/moment-beach-wide.png.asset.json";
import momentYoga from "@/assets/moment-yoga.png.asset.json";
import momentDining from "@/assets/moment-dining.png.asset.json";
import momentTurtle from "@/assets/moment-turtle.png.asset.json";

const FB_URL = "https://facebook.com/OnboardPanglaoBeachResort";

export const Route = createFileRoute("/")({
  component: Landing,
  head: () => ({
    meta: [
      { property: "og:image", content: heroHeart.url },
      { name: "twitter:image", content: heroHeart.url },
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
    <main id="top" className="min-h-screen bg-cream text-teak">
      <Navbar />

      {/* ============ 1. HERO — FULL-BLEED ============ */}
      <section className="relative w-full overflow-hidden" style={{ minHeight: "100vh" }}>
        <img
          src={heroHeart.url}
          alt="GUGMA heart-shaped bamboo landmark framing Panglao's turquoise ocean and traditional boats"
          width={1536}
          height={1024}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        {/* Soft Teak overlay — bottom-left/center only, keeps sky & right side vivid */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 70% at 15% 90%, rgba(74,52,39,0.55) 0%, rgba(74,52,39,0.35) 40%, rgba(74,52,39,0) 75%)",
          }}
        />

        <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-end px-6 pt-28 pb-24 md:px-12 md:pt-32 md:pb-28">
          <div className="max-w-xl">
            <Reveal delay={60}>
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3.5 py-1.5 backdrop-blur-md">
                <Star className="h-3.5 w-3.5 text-white" fill="currentColor" strokeWidth={0} />
                <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-white">
                  Loved by Guests Since Day One
                </span>
              </div>
            </Reveal>
            <Reveal delay={140}>
              <div
                className="eyebrow mt-6 text-white/90"
                style={{ textShadow: "0 2px 12px rgba(74,52,39,0.55)" }}
              >
                Onboard Panglao Beach Resort
              </div>
            </Reveal>
            <Reveal delay={220}>
              <h1
                className="mt-5 text-[32px] leading-[1.03] text-white sm:text-[36px] md:text-[52px] lg:text-[64px]"
                style={{ textShadow: "0 4px 24px rgba(74,52,39,0.55), 0 2px 6px rgba(0,0,0,0.35)" }}
              >
                Your Beach Escape<br />Starts Here.
              </h1>
            </Reveal>
            <Reveal delay={300}>
              <p
                className="mt-6 max-w-md text-base text-white/90 md:text-lg"
                style={{ textShadow: "0 2px 10px rgba(74,52,39,0.55)" }}
              >
                Beachfront stays, island tours, and everything in between.
              </p>
            </Reveal>
            <Reveal delay={380}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                <a
                  href={FB_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center justify-center gap-3 rounded-xl bg-terracotta px-7 py-4 text-sm font-bold uppercase tracking-[0.15em] text-white shadow-[var(--shadow-glow)] transition hover:brightness-110"
                >
                  Book via Facebook
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </a>
                <a
                  href="#packages"
                  className="inline-flex items-center justify-center gap-3 rounded-xl border-2 border-white bg-transparent px-7 py-4 text-sm font-bold uppercase tracking-[0.15em] text-white transition hover:bg-white/15"
                >
                  View Packages
                </a>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Scroll indicator — centered at very bottom of hero */}
        <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 scroll-bob text-white">
          <div
            className="flex flex-col items-center gap-2"
            style={{ textShadow: "0 2px 8px rgba(74,52,39,0.6)" }}
          >
            <span className="eyebrow">Scroll</span>
            <ChevronDown className="h-4 w-4" />
          </div>
        </div>
      </section>

      {/* ============ FILMSTRIP ============ */}
      <section className="bg-cream px-6 pt-10 pb-6 md:pt-14 md:pb-10">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-12 md:gap-5">
            {[
              { img: starfish, label: "Beachfront", span: "md:col-span-4" },
              { img: room, label: "Rooms", span: "md:col-span-3" },
              { img: dining, label: "Dining", span: "md:col-span-2" },
              { img: momentHeartDay, label: "Island Tours", span: "md:col-span-3" },
            ].map((c) => (
              <figure key={c.label} className={c.span}>
                <div className="overflow-hidden rounded-2xl shadow-[var(--shadow-soft)]">
                  <img
                    src={c.img}
                    alt={c.label}
                    loading="lazy"
                    className="h-40 w-full object-cover transition duration-700 hover:scale-105 md:h-48"
                  />
                </div>
                <figcaption className="mt-3 text-[10.5px] font-bold uppercase tracking-[0.18em] text-teak/70">
                  {c.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 2. ABOUT ============ */}
      <section className="bg-cream px-6 py-28 text-center md:py-40">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <div className="eyebrow text-ocean">About Us</div>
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
              className="mt-10 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-ocean hover:text-teak"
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
            <div className="eyebrow text-ocean">The Onboard Experience</div>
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
              className="mt-10 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-ocean hover:text-teak"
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
            <div className="eyebrow text-ocean">Our Story</div>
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
                <div className="eyebrow text-ocean">Special Packages</div>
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
                    <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-ocean group-hover:text-teak">
                      View Details <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 5b. ROOM RATES ============ */}
      <section id="rates" className="px-6 py-28 md:py-40" style={{ backgroundColor: "#c9c5b4" }}>
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="max-w-2xl">
              <div className="eyebrow text-ocean">Room Rates</div>
              <h2 className="mt-4 text-4xl md:text-6xl">Find Your Perfect Stay.</h2>
              <p className="mt-6 text-base text-teak/70">
                Comfortable rooms for every budget — front beach access included.
              </p>
            </div>
          </Reveal>

          <div className="mt-16 grid gap-6 md:grid-cols-3 md:gap-8">
            {[
              { name: "Mixed Dormitory", sub: "Front Beach · Aircon", price: "₱885", unit: "per head / night", pax: "Shared bunks", breakfast: false },
              { name: "Queen Room", sub: "Aircon", price: "₱2,200", unit: "per night", pax: "2 pax", breakfast: true },
              { name: "King Room", sub: "Aircon", price: "₱2,300", unit: "per night", pax: "2 pax", breakfast: true },
              { name: "Family Room", sub: "Aircon", price: "₱2,500", unit: "per night", pax: "2 pax", breakfast: true },
              { name: "Kubo Fan Room", sub: "Fan", price: "₱1,350", unit: "per night", pax: "2 pax", breakfast: false },
              { name: "Economy Room", sub: "Aircon", price: "₱2,000", unit: "per night", pax: "2 pax", breakfast: true },
            ].map((r, i) => (
              <Reveal key={r.name} delay={i * 80}>
                <div className="group flex h-full flex-col rounded-2xl border-t-4 border-ocean bg-cream p-8 shadow-[var(--shadow-soft)] transition duration-500 hover:-translate-y-2 hover:shadow-[var(--shadow-lift)]">
                  <h3 className="text-2xl font-extrabold text-teak">{r.name}</h3>
                  <div className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-coastal">{r.sub}</div>
                  <div className="mt-6 flex items-baseline gap-2">
                    <span className="text-5xl font-extrabold text-terracotta">{r.price}</span>
                  </div>
                  <div className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-teak/60">{r.unit}</div>
                  <div className="mt-6 flex items-center justify-between border-t border-rocky/40 pt-5 text-sm">
                    <span className="font-bold text-teak">{r.pax}</span>
                    {r.breakfast ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-ocean/10 px-3 py-1 text-xs font-bold text-ocean">
                        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 12l5 5L20 7" strokeLinecap="round" strokeLinejoin="round"/></svg>
                        Free breakfast
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-rocky/30 px-3 py-1 text-xs font-bold text-teak/60">
                        <span className="h-0.5 w-3 bg-teak/50" />
                        No breakfast
                      </span>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-16 rounded-2xl bg-cream p-8 md:p-10 shadow-[var(--shadow-soft)]">
              <div className="eyebrow text-ocean">Extra Person Rates</div>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div className="border-l-2 border-ocean pl-5">
                  <div className="text-sm font-bold uppercase tracking-[0.14em] text-teak">Ages 11 & up</div>
                  <div className="mt-2 text-lg font-extrabold text-teak">+₱650 <span className="text-sm font-semibold text-teak/60">AC Rooms</span></div>
                  <div className="text-lg font-extrabold text-teak">+₱450 <span className="text-sm font-semibold text-teak/60">Fan Room</span></div>
                </div>
                <div className="border-l-2 border-coastal pl-5">
                  <div className="text-sm font-bold uppercase tracking-[0.14em] text-teak">Ages 4–10</div>
                  <div className="mt-2 text-lg font-extrabold text-teak">+₱500 <span className="text-sm font-semibold text-teak/60">AC Rooms</span></div>
                  <div className="text-lg font-extrabold text-teak">+₱350 <span className="text-sm font-semibold text-teak/60">Fan Room</span></div>
                </div>
              </div>
              <p className="mt-6 text-sm italic text-teak/60">Breakfast not included for additional persons.</p>
            </div>
          </Reveal>

          <Reveal>
            <div className="mt-12 flex justify-center">
              <a
                href={FB_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-terracotta px-8 py-4 text-sm font-extrabold uppercase tracking-[0.18em] text-white shadow-[var(--shadow-soft)] transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)]"
              >
                <Facebook className="h-4 w-4" /> Book via Facebook
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ 6. MOMENTS GALLERY ============ */}
      <section className="px-6 py-28 md:py-40" style={{ backgroundColor: "#c9c5b4" }}>
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="max-w-2xl">
              <div className="eyebrow text-ocean">Moments</div>
              <h2 className="mt-4 text-4xl md:text-6xl">Moments Worth<br />Remembering.</h2>
              <p className="mt-6 text-base text-teak/70">
                Small, warm scenes from around the resort — the kind guests keep going home with.
              </p>
            </div>
          </Reveal>

          <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
            <MomentCard img={momentYoga.url} caption="Yoga by the sea" />
            <MomentCard img={momentDining.url} caption="Shared meals by the shore" />
            <MomentCard img={momentGroupEntrance.url} caption="Guests at the resort" />
            <MomentCard img={momentBeachWide.url} caption="Beachfront view" />
            <MomentCard img={momentTurtle.url} caption="Underwater encounters" />
            <MomentCard img={momentWater.url} caption="Turquoise waters" />
          </div>
        </div>
      </section>

      {/* ============ 7. TOUR HIGHLIGHTS ============ */}
      <section className="bg-cream px-6 py-28 md:py-40">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="max-w-2xl">
              <div className="eyebrow text-ocean">Countryside</div>
              <h2 className="mt-4 text-4xl md:text-6xl">Explore Bohol's<br />Countryside.</h2>
              <p className="mt-6 text-base text-teak/70">
                Six stops that make up the classic Bohol day — hills, wildlife, river, and heritage.
              </p>
            </div>
          </Reveal>

          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { name: "Chocolate Hills", accent: "var(--ocean)", icon: Mountain },
              { name: "Philippine Tarsier Sanctuary", accent: "var(--ocean)", icon: Squirrel },
              { name: "Loboc River Cruise", accent: "var(--ocean)", icon: Ship },
              { name: "Bilar Man-Made Forest", accent: "var(--ocean)", icon: Trees },
              { name: "Baclayon Church", accent: "var(--ocean)", icon: Church },
              { name: "Blood Compact Shrine", accent: "var(--ocean)", icon: Handshake },
            ].map((t, i) => (
              <Reveal key={t.name} delay={i * 60}>
                <article
                  className="flex h-full items-center gap-4 rounded-2xl bg-cream-soft p-6"
                  style={{ borderLeft: `3px solid ${t.accent}` }}
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ocean/10">
                    <t.icon className="h-5 w-5" style={{ color: t.accent }} strokeWidth={2} />
                  </span>
                  <h3 className="text-base font-extrabold text-teak md:text-lg">{t.name}</h3>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 8. ISLAND HOPPING ============ */}
      <section className="px-6 py-28 md:py-40" style={{ backgroundColor: "#c9c5b4" }}>
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <div className="eyebrow text-ocean">On The Water</div>
            <h2 className="mt-6 text-4xl md:text-6xl">
              Private Panglao<br />Island Hopping.
            </h2>
            <p className="mx-auto mt-8 max-w-xl text-base text-teak/80 md:text-lg">
              Dolphin Watching · Balicasag Island · Virgin Island — the perfect spot to walk in shallow waters and take stunning photos.
            </p>
          </Reveal>

          <Reveal delay={120}>
            <div className="mx-auto mt-10 max-w-xl border-l-2 border-ocean py-2 pl-6 text-left">
              <div className="eyebrow text-teak">Traveler Tip</div>
              <p className="mt-3 text-sm leading-relaxed text-teak/85 md:text-base">
                Book a private boat or car if you need to be back by a specific time. Shared boats travel as one group — everyone waits for the slowest passengers.
              </p>
            </div>
          </Reveal>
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
            <a href="tel:+639244138004" className="flex items-center justify-center gap-3 text-lg font-bold hover:text-ocean">
              <span aria-hidden>📱</span> 0924 413 8004
            </a>
            <a href="tel:+639959401799" className="flex items-center justify-center gap-3 text-lg font-bold hover:text-ocean">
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
              <a href="tel:+639244138004" className="block hover:text-ocean">0924 413 8004</a>
              <a href="tel:+639959401799" className="block hover:text-ocean">+63 995 940 1799</a>
            </div>
          </div>

          <div>
            <div className="eyebrow text-cream/60">Follow Us</div>
            <a
              href={FB_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm font-bold hover:text-ocean"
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

function MomentCard({ img, caption }: { img: string; caption: string }) {
  return (
    <figure className="overflow-hidden rounded-2xl shadow-[var(--shadow-soft)]">
      <img
        src={img}
        alt={caption}
        loading="lazy"
        className="aspect-square h-full w-full object-cover"
      />
    </figure>
  );
}
