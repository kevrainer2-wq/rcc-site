import { useState, useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Phone, Clock, ShieldCheck, Sparkles, Truck, Wrench, Droplets, Star, CheckCircle2, MapPin, Award, Zap, DollarSign, ThumbsUp, Info, Lightbulb } from "lucide-react";
import heroTruck from "@/assets/rcc-trucks.png.asset.json";
import svcSiphoning from "@/assets/service-siphoning.png";
import svcCleaning from "@/assets/service-cleaning.png";
import svcDeclog from "@/assets/service-declog.png";
import flyer from "@/assets/rcc-flyer.asset.json";
import rccLogo from "@/assets/rcc-logo-wide.png.asset.json";
import work01 from "@/assets/work-01.png.asset.json";
import work03 from "@/assets/work-03.png.asset.json";
import work04 from "@/assets/work-04.png.asset.json";
import work05 from "@/assets/work-05.png.asset.json";
import work06 from "@/assets/work-06.png.asset.json";
import work07 from "@/assets/work-07.png.asset.json";
import work08 from "@/assets/work-08.jpg.asset.json";
import work09 from "@/assets/work-09.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RCC Plumbing Services Malabanan — Expert Plumbing Solutions You Can Trust" },
      { name: "description", content: "Over 12+ years of trusted Malabanan siphoning, de-clogging, and manual cleaning across CALABARZON. Fast response, reliable service, clean workmanship — 24/7." },
      { property: "og:title", content: "RCC Plumbing Services Malabanan — Expert Plumbing Solutions" },
      { property: "og:description", content: "12+ years of expert Malabanan & plumbing service in Southern Luzon. 24/7 dispatch. Quality service, every time." },
      { property: "og:image", content: flyer.url },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Sora:wght@600;700;800;900&family=Inter:wght@400;500;600;700&display=swap" },
    ],
  }),
  component: Home,
});

const PHONE = "0955-0270394 (TM)";
const PHONE_TEL = "tel:09550270394";
const PHONE2 = "0947-8534004 (TNT)";
const PHONE2_TEL = "tel:09478534004";

function Home() {
  return (
    <div className="min-h-screen bg-gradient-page text-foreground">
      <Nav />
      <Hero />
      <PromiseBar />
      <WorkGallery />
      <WhyUs />
      <Services />
      <Testimonials />
      <CTA />
      <Coverage />
      <Footer />
    </div>
  );
}

function Logo() {
  return (
    <a href="#" className="flex items-center">
      <img src={rccLogo.url} alt="RCC Malabanan Logo" className="h-12 w-auto" />
    </a>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-gradient-hero border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-1 md:px-6 md:py-2 flex items-center justify-between">
        <Logo />
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
          <a href="#services" className="hover:text-white transition">Services</a>
          <a href="#why" className="hover:text-white transition">Why us</a>
          <a href="#reviews" className="hover:text-white transition">Reviews</a>
          <a href="#coverage" className="hover:text-white transition">Coverage</a>
        </nav>
        <a href={PHONE_TEL} className="inline-flex items-center gap-2 rounded-full bg-white text-primary px-4 py-2 text-sm font-semibold shadow-card-blue hover:scale-[1.02] transition ml-2 md:ml-4">
          <Phone className="w-4 h-4" /> <span className="hidden sm:inline">Call 24/7</span>
        </a>
      </div>
    </header>
  );
}

function RotatingText() {
  const phrases = [
    "Kami ang sagot!",
    "Let's Fix it!",
    "Call us today!",
  ];
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<"in" | "out">("in");

  useEffect(() => {
    const cycle = setInterval(() => {
      setPhase("out");
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % phrases.length);
        setPhase("in");
      }, 350);
    }, 2800);
    return () => clearInterval(cycle);
  }, []);

  return (
    <span
      className="inline-block px-2 py-1 italic font-bold normal-case bg-gradient-to-r from-lime-400 to-emerald-500 bg-clip-text text-transparent min-w-[260px] sm:min-w-[340px] md:min-w-[420px] lg:min-w-[500px] text-left"
      style={{
        opacity: phase === "in" ? 1 : 0,
        transform: phase === "in" ? "translateY(0)" : "translateY(-10px)",
        filter: phase === "in" ? "drop-shadow(0 0 10px rgba(132,204,22,0.55))" : "none",
        transition: "opacity 350ms ease, transform 350ms ease, filter 350ms ease",
      }}
    >
      {phrases[index]}
    </span>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute inset-0 opacity-40" style={{
        backgroundImage: "radial-gradient(circle at 15% 20%, rgba(255,255,255,.28), transparent 45%), radial-gradient(circle at 85% 90%, rgba(120,255,170,.18), transparent 45%)",
      }} />
      {/* subtle grid */}
      <div className="absolute inset-0 opacity-[0.08]" style={{
        backgroundImage: "linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }} />

      <div className="relative mx-auto max-w-7xl px-6 pt-8 pb-20 lg:pt-14 lg:pb-28 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 text-primary-foreground">
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/15 backdrop-blur px-3.5 py-1.5 text-xs font-bold tracking-wide uppercase text-accent-glow">
            <Award className="w-3.5 h-3.5" /> OVER 12+ YEARS OF SERVICE
          </div>
          <h1 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1.05] text-balance uppercase whitespace-pre-line">
            BARADONG TUBO,{"\u00a0"}{"\n"}
            PUNONG POZO NEGRO?{"\n"}
            <RotatingText />
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/95 leading-relaxed drop-shadow-md">
            Pozo Negro Siphoning, Declogging, Expert Plumbing, Manual Cleaning?{" "}
            <span className="font-extrabold text-accent-glow" style={{ textShadow: "0 0 12px rgba(132,204,22,0.45)" }}>Our experts can fix the problem!</span>
          </p>
          <div className="mt-8 flex flex-wrap gap-3 justify-center sm:justify-start">
            <a href={PHONE_TEL} className="inline-flex items-center gap-3 rounded-full bg-white text-primary px-7 py-4 font-bold shadow-glow hover:scale-[1.02] transition">
              <Phone className="w-5 h-5" /> Call {PHONE}
            </a>
            <a href={PHONE2_TEL} className="inline-flex items-center gap-3 rounded-full bg-accent text-accent-foreground px-7 py-4 font-bold shadow-glow hover:scale-[1.02] transition">
              <Phone className="w-5 h-5" /> Call {PHONE2}
            </a>
            <a href="#services" className="inline-flex items-center gap-2 rounded-full border-2 border-accent/60 bg-accent/10 px-6 py-4 font-bold text-white hover:bg-accent/20 transition">
              Our Services
            </a>
          </div>
          <div className="mt-10 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-x-6 gap-y-3 text-white/85 text-sm font-medium">
            <div className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-accent-glow shrink-0" /> Licensed crew</div>
            <div className="flex items-center gap-2"><Clock className="w-4 h-4 text-accent-glow shrink-0" /> 24/7 dispatch</div>
            <div className="flex items-center gap-2"><Sparkles className="w-4 h-4 text-accent-glow shrink-0" /> Clean &{"\u00a0"}Tidy</div>
            <div className="flex items-center gap-2"><ThumbsUp className="w-4 h-4 text-accent-glow shrink-0" /> Satisfaction guaranteed</div>
          </div>
        </div>

        <div className="lg:col-span-5 relative">
          <div className="p-1.5 rounded-3xl bg-gradient-to-br from-accent/50 to-primary/50 shadow-glow">
            <div className="relative rounded-[20px] overflow-hidden ring-1 ring-white/10">
              <img src={heroTruck.url} alt="RCC Plumbing Services Malabanan crew on site" width={1536} height={1024} className="w-full h-auto object-cover" />
              <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-gradient-accent text-accent-foreground px-3 py-1.5 text-xs font-extrabold uppercase tracking-wide shadow-card-blue">
                <Zap className="w-3.5 h-3.5" /> 24/7 ON CALL
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* wave divider */}
      <svg className="absolute bottom-0 left-0 right-0 w-full" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden>
        <path fill="var(--background)" d="M0,32 C320,80 720,0 1080,32 C1260,48 1380,40 1440,32 L1440,80 L0,80 Z" />
      </svg>
    </section>
  );
}

function PromiseBar() {
  const items = [
    { icon: Clock, k: "FAST", v: "RESPONSE", d: "We're quick when you need us most." },
    { icon: ShieldCheck, k: "RELIABLE", v: "SERVICE", d: "Count on our 12+ years of dedication." },
    { icon: Sparkles, k: "CLEAN", v: "& TIDY", d: "We leave your place clean and worry-free." },
    { icon: Phone, k: "24/7", v: "ON CALL", d: "We're here whenever you need us." },
  ];
  return (
    <section className="mx-auto max-w-7xl px-6 -mt-10 relative z-10">
      <div className="grid grid-cols-2 lg:grid-cols-4 rounded-2xl bg-card shadow-card-blue overflow-hidden border border-border">
        {items.map((it, i) => (
          <div key={i} className="px-4 py-5 sm:px-6 sm:py-6 flex items-start gap-3 sm:gap-4 border-r last:border-r-0 border-border/60 odd:border-b lg:odd:border-b-0 [&:nth-child(-n+2)]:border-b lg:[&:nth-child(-n+2)]:border-b-0">
            <div className="shrink-0 w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-gradient-accent text-accent-foreground grid place-items-center shadow-card-blue">
              <it.icon className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <div className="font-display font-black text-primary leading-tight">
                <span className="text-accent">{it.k}</span> {it.v}
              </div>
              <p className="text-xs text-muted-foreground mt-1 leading-snug">{it.d}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Services() {
  const services = [
    { img: svcDeclog, icon: Wrench, title: "DE-CLOGGING", desc: "Baradong lababo, CR, or septic tank? We clear stubborn blockages quickly with the right tools — no mess, no fuss." },
    { img: svcCleaning, icon: Droplets, title: "MANUAL CLEANING", desc: "Hands-on septic and drainage cleaning by trained crew. Thorough work that prevents future overflow and odors." },
    { img: svcSiphoning, icon: Truck, title: "SIPHONING", desc: "Professional pozo negro and septic tank siphoning using vacuum trucks — for homes, restaurants, and commercial sites." },
  ];
  return (
    <section id="services" className="relative overflow-hidden">
      {/* Section background with subtle gradient and pattern */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/[0.03] to-background" />
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: "radial-gradient(circle at 1px 1px, rgba(0,0,0,0.4) 1px, transparent 0)",
        backgroundSize: "32px 32px"
      }} />

      <div className="relative mx-auto max-w-7xl px-6 pt-12 pb-16 lg:pt-20 lg:pb-28">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary/20 to-accent/20 text-primary px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest border border-primary/20">
            <Info className="w-3.5 h-3.5" /> HOME& HEALTH
          </div>
          <h2 className="mt-5 font-display text-4xl md:text-5xl lg:text-6xl font-black text-balance uppercase whitespace-pre-line leading-[1.05]">
            BARADONG TUBO, CR, O{"\n"}
            POZO NEGRO?{"\n"}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">ALAM MO BA?</span>
          </h2>
        </div>

        {/* Enhanced info card */}
        <div className="mt-8 relative">
          <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-primary/40 via-accent/40 to-primary/40 opacity-70 blur-sm" />
          <div className="relative rounded-3xl border border-border bg-gradient-to-br from-card to-card/80 backdrop-blur p-6 sm:p-8 shadow-card-blue">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-primary to-accent grid place-items-center shrink-0 shadow-glow">
                <Lightbulb className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground block">DID YOU KNOW?</span>
                <span className="text-sm font-bold text-foreground">Why clogged drains & full septic tanks matter</span>
              </div>
            </div>
            <p className="text-sm sm:text-base leading-relaxed text-foreground/90">
              Alam mo ba na ang baradong linya o punong pozo negro ay hindi lang basta nakakaabala? Ito ay delikadong pagmulan ng mga sakit gaya ng cholera, diarrhea, at skin infections dahil sa paglabas ng bacteria at masasamang virus. Bukod dito, ang pagtagal nito ay maaaring magdulot ng mamahaling pagkasira ng iyong mga tubo at pagbaha ng dumi sa loob ng iyong bahay.
            </p>
            <p className="mt-4 text-sm sm:text-base font-bold text-primary">
              Regular check-ups help prevent costly damage and keep your family safe.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href={PHONE_TEL} className="flex items-center gap-3 rounded-full bg-gradient-to-r from-primary to-primary/80 text-primary-foreground px-6 py-3 text-sm font-bold shadow-glow hover:opacity-90 transition">
                <Phone className="w-4 h-4" /> Call {PHONE}
              </a>
              <a href={PHONE2_TEL} className="flex items-center gap-3 rounded-full bg-gradient-to-r from-accent to-accent/80 text-accent-foreground px-6 py-3 text-sm font-bold shadow-glow hover:opacity-90 transition">
                <Phone className="w-4 h-4" /> Call {PHONE2}
              </a>
            </div>
          </div>
        </div>

        {/* Service cards */}
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <article key={i} className="group relative rounded-3xl bg-card border border-border p-1 shadow-card-blue hover:shadow-glow transition-all duration-300 hover:-translate-y-2">
              {/* Gradient top border line */}
              <div className="absolute top-0 left-6 right-6 h-1 rounded-full bg-gradient-to-r from-primary via-accent to-primary opacity-60 group-hover:opacity-100 transition-opacity" />
              <div className="rounded-[20px] bg-gradient-to-b from-card to-card/50 p-5 h-full flex flex-col">
                <div className="aspect-[4/3] rounded-2xl bg-gradient-soft grid place-items-center mb-5 overflow-hidden relative ring-1 ring-white/5">
                  <img src={s.img} alt={s.title} width={768} height={768} loading="lazy" className="w-3/4 h-3/4 object-contain transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute top-3 right-3 w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent grid place-items-center text-white shadow-glow transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                    <s.icon className="w-5 h-5" />
                  </div>
                </div>
                <h3 className="font-display text-2xl font-extrabold text-foreground uppercase tracking-tight">{s.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed flex-1">{s.desc}</p>
                <a href={PHONE_TEL} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary group-hover:gap-3 transition-all">
                  Book this service <span className="text-accent group-hover:translate-x-1 transition-transform">→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  const items = [
    { icon: Award, title: "12+ years of experience", desc: "Over a decade serving Laguna, Cavite, Batangas & Quezon Province homes and businesses with consistent quality." },
    { icon: Clock, title: "Fast 24/7 response", desc: "Call us anytime — we dispatch quickly and arrive in under an hour on most jobs." },
    { icon: CheckCircle2, title: "Transparent pricing", desc: "No hidden charges. You know exactly what you're paying for, every time." },
    { icon: Sparkles, title: "Clean & professional", desc: "We respect your space. Neat crew, efficient work, zero mess left behind." },
  ];
  return (
    <section id="why" className="pt-4 pb-10 lg:pt-12 lg:pb-16 bg-gradient-soft">
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 text-primary px-3 py-1 text-xs font-bold uppercase tracking-widest">
            WHY RCC MALABANAN?
          </div>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-black text-balance uppercase">
            QUALITY SERVICE. <span className="text-accent">EVERY TIME.</span>
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            We built our reputation one job at a time. We show up fast, charging fairly,
            and leaving every property with a job well done.
          </p>

          <div className="mt-8 rounded-2xl border border-border bg-card p-6 shadow-card-blue">
            <div className="flex items-center gap-4">
              <div className="font-display text-6xl font-black bg-gradient-to-br from-primary to-accent bg-clip-text text-transparent leading-none">12+</div>
              <div>
                <div className="font-bold">Years of trusted service</div>
                <div className="text-sm text-muted-foreground">Across CALABARZON residential homes, restaurants, offices & more.</div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={PHONE_TEL} className="inline-flex items-center gap-3 rounded-full bg-primary text-primary-foreground px-7 py-4 font-bold shadow-card-blue hover:opacity-90 transition justify-center w-full sm:w-auto">
              <Phone className="w-5 h-5" /> {PHONE}
            </a>
            <a href={PHONE2_TEL} className="inline-flex items-center gap-3 rounded-full bg-accent text-accent-foreground px-7 py-4 font-bold shadow-card-blue hover:opacity-90 transition justify-center w-full sm:w-auto">
              <Phone className="w-5 h-5" /> {PHONE2}
            </a>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-5">
          {items.map((it, i) => (
            <div key={i} className="rounded-2xl bg-card p-6 border border-border shadow-card-blue hover:-translate-y-1 transition">
              <div className="w-11 h-11 rounded-xl bg-gradient-hero text-primary-foreground grid place-items-center mb-4">
                <it.icon className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-extrabold">{it.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WorkGallery() {
  const images = [
    { src: work09.url, alt: "RCC Malabanan siphoning service trucks and crew at work" },
    { src: work08.url, alt: "RCC Malabanan truck during commercial siphoning work" },
    { src: work01.url, alt: "Technician performing manual drainage cleaning in a narrow service area" },
    { src: work05.url, alt: "Worker siphoning a septic tank opening with safety gear" },
    { src: work03.url, alt: "Drain de-clogging machine clearing a trench line" },
    { src: work04.url, alt: "Mechanical drain auger clearing a bathroom floor drain" },
    { src: work06.url, alt: "Crew working on septic tank siphoning with orange vacuum hose" },
    { src: work07.url, alt: "Technician clearing an indoor floor drain in a kitchen area" },
  ];

  return (
    <section className="pt-8 pb-10 lg:pt-10 lg:pb-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 text-primary px-3 py-1 text-xs font-bold uppercase tracking-widest">
            OUR EXPERTS AT WORK{"\u00a0"}
          </div>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-black uppercase text-balance">
            LET OUR EXPERTS{"\n"}<span className="bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">FIX THE PROBLEM</span>{"\u00a0"}FOR YOU
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Mga kuha mula sa aming siphoning, de-clogging, at manual cleaning jobs.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5">
          {images.map((image, index) => (
            <figure key={index} className="overflow-hidden rounded-2xl border border-border bg-card shadow-card-blue">
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="h-44 w-full object-cover sm:h-56 md:h-64 lg:h-72"
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const reviews = [
    { q: "Sobrang hassle free ang experience! Tumawag ako kasi barado na septic tank namin. In less than 1 hour, andiyan na sila. Professional, malinis, very affordable. Highly recommended!", a: "Mark S.", c: "Laguna" },
    { q: "Consistent talaga ang quality ng gawa ng RCC Malabanan. Sila ang contact ko for pozo negro and plumbing sa mga property ko.", a: "Belinda T.", c: "Batangas" },
    { q: "Mabait ang team, dumating on time, hindi kami tinaga sa presyo. Maayos at madali kausap. Solid for home and business!", a: "Rey M.", c: "Cavite" },
    { q: "From inquiry to actual service, smooth lahat. Walang hard selling, honest sa rate, sobrang linis nilang gumawa. Highly recommend", a: "Marj C.", c: "Laguna" },
  ];
  return (
    <section id="reviews" className="pt-4 pb-16 lg:pt-8 lg:pb-24 relative overflow-hidden">
      {/* ambient glow blobs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-accent/20 blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-20 -right-20 w-[500px] h-[500px] rounded-full bg-primary-glow/20 blur-[100px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="flex items-end justify-between flex-wrap gap-6">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-accent/20 border border-accent/30 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-widest text-accent-foreground animate-pulse">
              <ThumbsUp className="w-3.5 h-3.5" /> SATISFACTION GUARANTEED
            </div>
            <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl font-black uppercase whitespace-pre-line text-foreground leading-[1.1] cursor-default">
              <span className="graffiti-hover inline-block">REVIEWS</span>
              <br />
              <span className="graffiti-hover inline-block">FROM OUR CUSTOMERS.</span>
            </h2>
          </div>
          <div className="flex items-center gap-1.5 text-amber-400">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className="w-7 h-7 fill-current"
                style={{ animation: `star-shine 1.8s ease-in-out ${i * 0.15}s infinite` }}
              />
            ))}
          </div>
        </div>
        <div className="mt-12 grid md:grid-cols-2 gap-6">
          {reviews.map((r, i) => (
            <figure
              key={i}
              className="group rounded-2xl bg-card/80 backdrop-blur-sm border border-border p-7 shadow-card-blue relative overflow-hidden hover:-translate-y-1 hover:shadow-[0_20px_60px_-15px_color-mix(in_oklab,var(--color-accent)_35%,transparent)] transition-all duration-300"
            >
              <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-accent" />
              <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-accent/10 blur-2xl group-hover:bg-accent/20 transition" />
              <div className="flex items-center gap-1 text-amber-400 mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star
                    key={j}
                    className="w-4 h-4 fill-current"
                    style={{ animation: `star-shine 1.8s ease-in-out ${j * 0.12 + i * 0.2}s infinite` }}
                  />
                ))}
              </div>
              <blockquote className="text-foreground leading-relaxed relative">
                <span className="absolute -top-2 -left-2 text-4xl text-accent/40 font-serif leading-none">"</span>
                {r.q}
                <span className="absolute -bottom-4 -right-2 text-4xl text-accent/40 font-serif leading-none">"</span>
              </blockquote>
              <figcaption className="mt-5 text-sm flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-gradient-accent grid place-items-center text-accent-foreground text-xs font-extrabold shadow-card-blue">
                  {r.a.charAt(0)}
                </span>
                <div>
                  <span className="font-bold text-primary block leading-tight">{r.a}</span>
                  <span className="text-xs text-muted-foreground">{r.c}</span>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="px-6">
      <div className="mx-auto max-w-7xl rounded-3xl bg-gradient-deep text-primary-foreground p-10 md:p-16 shadow-glow relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-accent/30 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-primary-glow/30 blur-3xl" />
        <div className="relative grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-accent/20 text-accent-glow px-3 py-1 text-xs font-bold uppercase tracking-widest">
              <Zap className="w-3.5 h-3.5" /> WE'RE HERE WHEN YOU NEED US
            </div>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-black leading-[1.05] text-balance uppercase whitespace-pre-line">
              DON'T WAIT.{"\n"}
              <span className="text-accent-glow">CALL RCC MALABANAN</span> NOW!
            </h2>
            <p className="mt-4 text-white/80 text-lg max-w-lg">
              One call, fast dispatch, clean job. Quality service, every time.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row lg:justify-end gap-3">
            <a href={PHONE_TEL} className="inline-flex items-center justify-center gap-3 rounded-full bg-white text-primary px-7 py-5 font-extrabold text-lg shadow-glow hover:scale-[1.02] transition">
              <Phone className="w-5 h-5" /> {PHONE}
            </a>
            <a href={PHONE2_TEL} className="inline-flex items-center justify-center gap-3 rounded-full bg-accent text-accent-foreground px-7 py-5 font-extrabold text-lg shadow-glow hover:scale-[1.02] transition">
              <Phone className="w-5 h-5" /> {PHONE2}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Coverage() {
  const areas = ["Laguna", "Cavite", "Batangas", "Quezon province"];
  return (
    <section id="coverage" className="pt-10 pb-10">
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-1">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 text-primary px-3 py-1 text-xs font-bold uppercase tracking-widest">
            COVERAGE
          </div>
          <h2 className="mt-4 font-display text-3xl md:text-4xl font-black uppercase">SERVING <span className="bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">LAGUNA, CAVITE, BATANGAS, AND QUEZON PROVINCE</span></h2>
          <p className="mt-4 text-muted-foreground">Residential homes, commercial, restaurants, hotels, schools, warehouses — we handle it all.</p>
        </div>
        <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-3">
          {areas.map((a) => (
            <div key={a} className="flex items-center gap-2 rounded-xl bg-card border border-border px-4 py-3 shadow-card-blue hover:border-accent transition">
              <MapPin className="w-4 h-4 text-accent" />
              <span className="font-semibold text-sm">{a}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-gradient-footer text-white/80 mt-6 relative overflow-hidden">
      <div className="absolute inset-0 opacity-30" style={{
        backgroundImage: "radial-gradient(circle at 20% 80%, oklch(0.78 0.21 142 / 0.25), transparent 50%), radial-gradient(circle at 80% 20%, oklch(0.62 0.22 252 / 0.2), transparent 50%)",
      }} />
      <div className="relative mx-auto max-w-7xl px-6 py-10 grid md:grid-cols-3 gap-10">
        <div>
          <a href="#" className="inline-block">
            <img src={rccLogo.url} alt="RCC Malabanan Logo" className="h-14 w-auto" />
          </a>
          <p className="mt-4 text-sm max-w-sm">Expert plumbing solutions you can trust. 12+ years of Malabanan siphoning, de-clogging, and manual cleaning across Batangas, Cavite, Laguna and Quezon Province.</p>
        </div>
        <div>
          <div className="text-white font-semibold mb-3">Services</div>
          <ul className="space-y-2 text-sm">
            <li>De-Clogging</li>
            <li>Manual Cleaning</li>
            <li>Siphoning</li>
            <li>Expert Plumbing</li>
            <li>Emergency 24/7 Dispatch</li>
          </ul>
        </div>
        <div>
          <div className="text-white font-semibold mb-3">Contact</div>
          <a href={PHONE_TEL} className="text-white text-xl font-display font-extrabold hover:text-accent-glow transition block">{PHONE}</a>
          <a href={PHONE2_TEL} className="text-white text-xl font-display font-extrabold hover:text-accent-glow transition block mt-1">{PHONE2}</a>
          <p className="mt-2 text-sm">Available 24 hours, 7 days a week.</p>
          <p className="mt-1 text-sm text-white/60">Call us Today!</p>
        </div>
      </div>
      <div className="border-t border-white/10 relative">
        <div className="mx-auto max-w-7xl px-6 py-5 text-xs text-white/60 flex justify-between flex-wrap gap-2">
          <span>© {new Date().getFullYear()} RCC Plumbing Services Malabanan. All rights reserved.</span>
          <span>Quality service. Every time.</span>
        </div>
      </div>
    </footer>
  );
}
