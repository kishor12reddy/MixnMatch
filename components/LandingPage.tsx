"use client";

import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  CalendarDays,
  Check,
  ChevronDown,
  MapPin,
  MessageCircle,
  QrCode,
  ScanLine,
  Sparkles,
  UsersRound,
  Zap,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const revealGroups = [
  { color: "Violet", number: 14, people: 7, swatch: "#4A5CF7" },
  { color: "Teal", number: 3, people: 6, swatch: "#2AB87A" },
  { color: "Yellow", number: 9, people: 8, swatch: "#FFE14D" },
  { color: "Orange", number: 5, people: 5, swatch: "#F26336" },
  { color: "Pink", number: 11, people: 6, swatch: "#F72585" },
];

const storyCards = [
  {
    icon: CalendarDays,
    label: "Lobby",
    title: "The room starts before the room.",
    body: "Attendees join from a QR link, see the countdown, and know something social is about to happen.",
    tone: "bg-sun",
  },
  {
    icon: MessageCircle,
    label: "Questions",
    title: "Five answers become useful signal.",
    body: "Goals, energy, interests, roles, and social comfort turn into context instead of awkward small talk.",
    tone: "bg-white",
  },
  {
    icon: Sparkles,
    label: "Matching",
    title: "Groups form with intent.",
    body: "MixNmatch creates circles with enough common ground to start and enough difference to matter.",
    tone: "bg-electric text-white",
  },
  {
    icon: QrCode,
    label: "After",
    title: "The best conversations keep going.",
    body: "Ephemeral QR and missed connections help people follow up after the event ends.",
    tone: "bg-matcha text-white",
  },
];

const steps = [
  ["01", "Host creates event", "Select event type, location, and matching style. Instantly get a page, invite link, and QR code.", "Custom event page, live in seconds"],
  ["02", "People join and answer", "Attendees build an abstract profile and answer five quick questions designed for the event.", "83 profiles. 83 sets of goals."],
  ["03", "Smart matching", "The engine analyzes goals, interests, backgrounds, and traits. Groups or pairs form instantly.", "12 curated groups."],
  ["04", "Live reveal", "Everyone's phone shows a color and number simultaneously. Hold it up. Find your people.", "GROUP 14. VIOLET."],
  ["05", "QR and missed connections", "Ephemeral QR saves contacts. After the event, see who you crossed paths with and follow up.", '"Met my future co-founder."'],
];

const services = [
  ["Smart Matching", "Goal-based matching", "Interest alignment", "Skill pairing", "Personality fit"],
  ["Live Reveal", "Color and number system", "Real-time sync", "Group icebreaker", "Rotation rounds"],
  ["Event Lobby", "Pre-event countdown", "Hidden attendees", "Anticipation builder", "Custom branding"],
  ["QR Exchange", "Ephemeral QR codes", "1-tap connection save", "Privacy-first design", "Auto-expires"],
  ["Missed Connections", "Post-event profiles", "Who you crossed paths with", "Smart follow-ups", "Event memories"],
];

const eventTypes = [
  ["Startup Meetups", "Match by stage, goals, and seeking"],
  ["Hackathons", "Match by stack and roles"],
  ["College Fests", "Match by branch, year, and vibe"],
  ["Dating Events", "Match by values and personality"],
  ["Music Festivals", "Match by taste and energy"],
  ["Weddings", "Connect guests across families"],
  ["Community Meets", "Match by shared interests"],
  ["Corporate Events", "Match by role and project"],
];

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return reduced;
}

function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-site px-5 sm:px-8 lg:px-10 ${className}`}>{children}</div>;
}

function Section({
  id,
  children,
  tone = "cream",
  className = "",
}: {
  id?: string;
  children: React.ReactNode;
  tone?: "cream" | "cream2" | "dark" | "blue";
  className?: string;
}) {
  const tones = {
    cream: "bg-cream text-ink",
    cream2: "bg-cream2 text-ink",
    dark: "bg-ink text-white",
    blue: "bg-electric text-white",
  };

  return (
    <section id={id} className={`section-pad relative overflow-hidden ${tones[tone]} ${className}`}>
      {children}
    </section>
  );
}

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionHeader({
  eyebrow,
  title,
  body,
  align = "left",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  body?: string;
  align?: "left" | "center";
}) {
  return (
    <Reveal className={align === "center" ? "mx-auto max-w-4xl text-center" : "grid gap-6 lg:grid-cols-[minmax(0,760px)_minmax(280px,380px)] lg:items-end"}>
      <div>
        {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
        <h2 className="type-h2">{title}</h2>
      </div>
      {body && <p className={`body-large ${align === "center" ? "mx-auto mt-5 max-w-2xl" : ""}`}>{body}</p>}
    </Reveal>
  );
}

function Button({
  children,
  href,
  variant = "dark",
}: {
  children: React.ReactNode;
  href: string;
  variant?: "dark" | "light" | "outline";
}) {
  const variants = {
    dark: "border-ink bg-ink text-white hover:bg-electric",
    light: "border-ink bg-white text-ink hover:bg-sun",
    outline: "border-ink bg-transparent text-ink hover:bg-ink hover:text-white",
  };

  return (
    <a href={href} className={`button-base group ${variants[variant]}`}>
      {children}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
    </a>
  );
}

function Sticker({ children, tone = "yellow" }: { children: React.ReactNode; tone?: "yellow" | "blue" | "green" | "pink" | "white" }) {
  const tones = {
    yellow: "bg-sun text-ink",
    blue: "bg-electric text-white",
    green: "bg-matcha text-white",
    pink: "bg-pop text-white",
    white: "bg-white text-ink",
  };

  return <span className={`sticker-chip ${tones[tone]}`}>{children}</span>;
}

function Nav() {
  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b-2 border-ink bg-cream/92 backdrop-blur-xl">
      <Container className="flex h-16 items-center justify-between gap-4">
        <a href="#" className="font-display text-xl font-extrabold tracking-tight">
          MixN<span className="text-electric">match</span>
        </a>
        <div className="hidden items-center gap-7 text-sm font-medium text-ink/62 md:flex">
          <a href="#how" className="hover:text-ink">how it works</a>
          <a href="#reveal" className="hover:text-ink">live reveal</a>
          <a href="#events" className="hover:text-ink">events</a>
        </div>
        <a href="#footer" className="rounded-full border-2 border-ink bg-ink px-4 py-2 text-sm font-bold text-white transition hover:bg-electric">
          host an event
        </a>
      </Container>
    </nav>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);

  return (
    <section ref={ref} className="relative min-h-[calc(100svh-64px)] overflow-hidden bg-cream pt-16 text-ink">
      <div className="absolute inset-x-0 top-16 border-y-2 border-ink bg-electric py-2 text-white">
        <div className="marquee flex w-max gap-8 font-display text-sm font-extrabold uppercase tracking-wide">
          {Array.from({ length: 2 }).map((_, index) => (
            <span key={index} className="flex gap-8 whitespace-nowrap">
              <span>live reveal</span><span className="text-sun">*</span>
              <span>smart matching</span><span className="text-sun">*</span>
              <span>find your people</span><span className="text-sun">*</span>
              <span>events reimagined</span><span className="text-sun">*</span>
            </span>
          ))}
        </div>
      </div>
      <Container className="grid min-h-[calc(100svh-64px)] items-end pb-12 pt-24 lg:pb-16">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-end">
          <div>
            <Reveal>
              <div className="mb-5 flex flex-wrap gap-3">
                <Sticker tone="blue">now matching live</Sticker>
                <Sticker>hold it up</Sticker>
              </div>
              <h1 className="type-hero">
                find your<br />
                <span className="text-electric">people</span>{" "}
                <span className="text-outline">IRL.</span>
              </h1>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="grid gap-6">
            <p className="body-large">
              Thousands of events happen every weekend. You attend a 50-person meetup and leave having spoken to
              <strong className="font-bold text-ink"> exactly three</strong>. MixNmatch fixes this with smart matching,
              a live reveal, and conversations that actually begin.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Button href="#reveal">discover the method</Button>
              <Button href="#footer" variant="outline">host your event</Button>
            </div>
          </Reveal>
        </div>
        <a href="#chaos" className="mt-10 inline-flex w-fit items-center gap-2 text-sm font-bold text-ink/55">
          scroll <ChevronDown className="h-4 w-4" aria-hidden />
        </a>
      </Container>
    </section>
  );
}

function ChaosSection() {
  return (
    <Section id="chaos" tone="dark">
      <Container>
        <div className="grid gap-section lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SectionHeader
            eyebrow="The event problem"
            title={<>the paradox of <span className="text-sun">events.</span></>}
            body="The room is full of possible connections, but most people stay inside the same tiny orbit."
          />
          <Reveal className="panel-dark divide-y divide-white/10">
            {[
              ["Before", "Events are chaotic. People stay in their own circles. Introverts freeze. The right person was ten feet away and you never spoke."],
              ["Signal", "Before the event starts, people answer five focused questions. Goals, interests, and social energy become useful context."],
              ["After", "At the exact moment networking begins, color and number appear on every phone. Hold it up. Find your people."],
            ].map(([label, body]) => (
              <div key={label} className="grid gap-2 py-6 first:pt-0 last:pb-0 sm:grid-cols-[120px_1fr]">
                <p className="eyebrow text-sun/80">{label}</p>
                <p className="body-large text-white/[.68]">{body}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

function StorySection() {
  return (
    <Section tone="cream">
      <Container>
        <SectionHeader
          align="center"
          eyebrow="Product story"
          title={<>show the <span className="text-electric">moments</span>, not the menu.</>}
          body="From the lobby countdown to the live reveal to post-event missed connections, every touchpoint is built to make meeting people feel unusually easy."
        />
        <div className="mt-section grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {storyCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <Reveal key={card.label} delay={index * 0.05}>
                <article className={`card-base h-full ${card.tone}`}>
                  <div className="mb-8 flex items-center justify-between gap-4">
                    <Icon className="h-8 w-8" strokeWidth={2.2} aria-hidden />
                    <Sticker tone={card.tone.includes("text-white") ? "white" : "blue"}>{card.label}</Sticker>
                  </div>
                  <h3 className="type-card">{card.title}</h3>
                  <p className="mt-4 text-sm leading-7 opacity-70">{card.body}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}

function PhoneScreen({ phase }: { phase: number }) {
  const states = [
    { kicker: "Countdown", main: "03", sub: "Reveal starts soon", color: "#FFE14D" },
    { kicker: "Syncing", main: "GO", sub: "Phones are matching", color: "#2AB87A" },
    { kicker: "Your number", main: "14", sub: "Remember this", color: "#4A5CF7" },
    { kicker: "Your color", main: "Violet", sub: "Hold your phone up", color: "#9B5DE5" },
    { kicker: "Find your group", main: "14", sub: "Violet 14 - 7 people", color: "#6674FA" },
  ];
  const current = states[Math.min(phase, states.length - 1)];
  const isWord = current.main.length > 2;

  return (
    <div className="phone-frame">
      <div className="phone-screen">
        <div className="phone-notch"><span /></div>
        <div className="phone-body">
          <div className="phone-glow" style={{ background: current.color }} />
          <p className="eyebrow text-white/[.38]">{current.kicker}</p>
          <div className="h-px w-12 bg-white/15" />
          <motion.div
            key={current.main}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28 }}
            className={`font-display font-extrabold leading-none tracking-tight ${isWord ? "text-6xl" : "text-[8rem] md:text-[9rem]"}`}
          >
            {current.main}
          </motion.div>
          <div className="flex w-full items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/[.06] px-4 py-4">
            <span className="h-8 w-8 rounded-lg border border-white/20" style={{ background: current.color }} />
            <span className="font-display text-2xl font-extrabold">{phase < 3 ? "locked" : "Violet"}</span>
          </div>
          <p className="max-w-48 text-sm leading-6 text-white/48">{current.sub}</p>
          <ScanLine className="h-9 w-9 text-white/35" aria-hidden />
        </div>
      </div>
    </div>
  );
}

function LiveReveal() {
  const sectionRef = useRef<HTMLElement>(null);
  const [phase, setPhase] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !sectionRef.current) {
      setPhase(4);
      return;
    }

    const largeScreen = window.matchMedia("(min-width: 1024px)").matches;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: largeScreen ? "top top" : "top 70%",
        end: largeScreen ? "+=2200" : "bottom 30%",
        pin: largeScreen,
        scrub: 0.7,
        onUpdate: (self) => setPhase(Math.min(4, Math.floor(self.progress * 5))),
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section ref={sectionRef} id="reveal" className="relative overflow-hidden bg-ink text-white">
      <Container className="grid min-h-screen gap-section py-20 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:py-24">
        <Reveal className="relative z-10">
          <p className="eyebrow mb-4 text-sun">The signature moment</p>
          <h2 className="type-h2">
            group 14.<br />
            <span className="text-electric">violet.</span><br />
            go.
          </h2>
          <p className="body-large mt-6 max-w-md text-white/62">
            The room goes quiet for three seconds. Then every phone lights up with a color and a number. People look
            up, move, and find their group in seconds.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {["countdown", "phone sync", "number", "color", "groups"].map((item, index) => (
              <span key={item} className={`status-pill ${phase >= index ? "is-active" : ""}`}>
                {item}
              </span>
            ))}
          </div>
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-[minmax(280px,360px)_1fr] lg:items-center">
          <PhoneScreen phase={phase} />
          <Reveal className="grid gap-3">
            {revealGroups.map((group, index) => (
              <div key={group.color} className={`group-row ${phase >= 4 || index === 0 ? "opacity-100" : "opacity-45"}`}>
                <span className="h-4 w-4 rounded" style={{ background: group.swatch }} />
                <span className="font-display text-xl font-extrabold">{group.color}</span>
                <span className="ml-auto font-display text-2xl font-extrabold">{group.number}</span>
                <span className="w-20 text-right text-xs text-white/[.42]">{group.people} people</span>
              </div>
            ))}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function HowItWorks() {
  return (
    <Section id="how" tone="cream2">
      <Container>
        <SectionHeader
          eyebrow="How it works"
          title={<>five steps. zero awkward drift.</>}
          body="From setup to follow-up, the flow is clear enough for hosts and lightweight enough for attendees."
        />
        <div className="mt-section divide-y-2 divide-ink/10 border-y-2 border-ink/10">
          {steps.map(([num, title, body, outcome], index) => (
            <Reveal key={num} delay={index * 0.04}>
              <article className="grid gap-5 py-7 md:grid-cols-[72px_1fr_300px] md:items-center lg:py-8">
                <div className="font-display text-4xl font-extrabold tracking-tight text-ink/18">{num}</div>
                <div>
                  <h3 className="type-card">{title}</h3>
                  <p className="mt-2 max-w-2xl text-sm leading-7 text-ink/62">{body}</p>
                </div>
                <div className={`result-card ${index === 3 ? "bg-electric" : "bg-ink"}`}>
                  <p className="eyebrow text-white/[.42]">Result</p>
                  <p className="mt-2 font-display text-xl font-extrabold leading-tight">{outcome}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

function Services() {
  return (
    <Section id="services" tone="dark">
      <Container>
        <SectionHeader
          eyebrow="What hosts get"
          title={<>smart <span className="text-electric">networking</span>, packaged.</>}
          body="The product stays playful for attendees, but the system underneath gives organizers a complete event flow."
        />
        <div className="mt-section grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {services.map((card, index) => (
            <Reveal key={card[0]} delay={index * 0.04}>
              <article className="card-dark h-full">
                <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-full bg-electric text-white">
                  <Zap className="h-5 w-5" aria-hidden />
                </div>
                <h3 className="font-display text-2xl font-extrabold leading-none">{card[0]}</h3>
                <div className="my-5 h-px bg-white/[.12]" />
                {card.slice(1).map((item) => (
                  <div key={item} className="flex items-center gap-2 py-1.5 text-sm text-white/70">
                    <Check className="h-4 w-4 text-sun" aria-hidden /> {item}
                  </div>
                ))}
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

function Events() {
  return (
    <Section id="events" tone="cream">
      <Container>
        <SectionHeader
          eyebrow="Event types"
          title={<>proud to power <span className="text-electric">any</span> event.</>}
          body="One platform, infinite contexts. The matching adapts to the room instead of forcing every event into the same template."
        />
        <div className="mt-section grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {eventTypes.map(([name, sub], index) => (
            <Reveal key={name} delay={index * 0.03}>
              <article className={`event-card ${index === 0 ? "bg-electric text-white" : index === 3 ? "bg-ink text-white" : "bg-white"}`}>
                <UsersRound className="h-7 w-7" aria-hidden />
                <h3 className="mt-8 font-display text-2xl font-extrabold leading-none">{name}</h3>
                <p className="mt-3 text-sm leading-6 opacity-[.65]">{sub}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

function Proof() {
  const quotes = [
    ["Kiran Reddy", "Founder, Hyderabad", "I met my co-founder here. We're now building together. This is genuinely the most useful thing that's happened to me at an event."],
    ["Shreya Mathur", "Event Organizer, Bangalore", "Attendee satisfaction went up 40%. People actually talk to each other now. Our event feels alive for the first time."],
    ["Aditya Mishra", "ML Engineer, Pune", "I'm an introvert. I spoke to 12 people at a 50-person meetup. My mind is blown."],
  ];

  return (
    <Section tone="dark">
      <Container>
        <SectionHeader
          eyebrow="Proof"
          title={<>real people, real outcomes.</>}
          body="The product is designed around one metric that matters: more useful human conversations per room."
        />
        <div className="mt-section grid gap-4 lg:grid-cols-3">
          {quotes.map(([name, meta, quote], index) => (
            <Reveal key={name} delay={index * 0.05}>
              <article className="card-dark h-full">
                <div className="font-display text-sun">★★★★★</div>
                <p className="mt-5 text-lg leading-8 text-white/[.76]">"{quote}"</p>
                <div className="mt-8 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-electric font-display font-extrabold">
                    {name.split(" ").map((part) => part[0]).join("")}
                  </div>
                  <div>
                    <p className="font-bold">{name}</p>
                    <p className="text-sm text-white/[.42]">{meta}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["12k+", "connections made"],
            ["94%", "attendee satisfaction"],
            ["340+", "events powered"],
            ["8x", "more connections vs unstructured"],
          ].map(([num, label]) => (
            <div key={num} className="stat-block">
              <p className="font-display text-5xl font-extrabold tracking-tight text-electric">{num}</p>
              <p className="mt-2 text-xs font-bold uppercase tracking-wide text-white/[.42]">{label}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

function Footer() {
  return (
    <footer id="footer" className="bg-electric py-16 text-white lg:py-20">
      <Container>
        <div className="grid gap-section md:grid-cols-[1.2fr_.8fr_.8fr]">
          <div>
            <p className="eyebrow mb-4 text-white/60">Looking to host?</p>
            <h2 className="type-h2 max-w-2xl text-white">Host your next event with us.</h2>
            <p className="body-large mt-6 max-w-xl text-white/[.74]">
              Free for event organizers forever. Get your custom page, QR codes, and matching engine in 60 seconds.
            </p>
            <div className="mt-8">
              <Button href="mailto:hey@mixnmatch.app" variant="light">start for free</Button>
            </div>
          </div>
          <div>
            <p className="eyebrow mb-5 text-white/60">Office</p>
            <a className="footer-link" href="#">HITEC City</a>
            <a className="footer-link" href="#">Hyderabad, TS</a>
            <p className="mt-5 flex items-center gap-2 text-sm text-white/64">
              <MapPin className="h-4 w-4" aria-hidden /> Google Maps
            </p>
          </div>
          <div>
            <p className="eyebrow mb-5 text-white/60">Contact</p>
            <a className="footer-link" href="mailto:hey@mixnmatch.app">hey@mixnmatch.app</a>
            <a className="footer-link" href="#">send us a whatsapp*</a>
            <p className="mt-4 text-sm text-white/64">*we're gen-z. please do not call us.</p>
          </div>
        </div>
        <div className="mt-14 border-t-2 border-ink pt-6">
          <div className="font-display text-[clamp(4rem,14vw,13rem)] font-extrabold leading-none tracking-tight">
            <span className="text-ink">mix</span>nmatch
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-sm text-white/[.82]">
            <p>© 2026 MixNmatch · made with heart in Hyderabad</p>
            <div className="flex gap-4">
              <a href="#">instagram</a>
              <a href="#">x / twitter</a>
              <a href="#">linkedin</a>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}

export default function LandingPage() {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;

    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };

    frame = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, [reduced]);

  return (
    <main className="min-h-screen bg-cream text-ink">
      <Nav />
      <Hero />
      <ChaosSection />
      <StorySection />
      <LiveReveal />
      <HowItWorks />
      <Services />
      <Events />
      <Proof />
      <Footer />
      <div className="noise" aria-hidden />
    </main>
  );
}
