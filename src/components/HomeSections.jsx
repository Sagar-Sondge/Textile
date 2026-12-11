import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, animate, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { SITE, waLink } from "../config/site";

/* ---------- shared bits ---------- */
export function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Heading({ label, title, accent, center = true, children }) {
  return (
    <Reveal className={`max-w-2xl ${center ? "mx-auto text-center" : ""} mb-14`}>
      <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-400">{label}</span>
      <h2 className="mt-4 font-serif text-3xl md:text-5xl leading-tight text-ink">
        {title}{" "}
        <span className="font-sans italic font-semibold text-amber-400">{accent}</span>
      </h2>
      {children && <p className="mt-5 text-sm md:text-base leading-relaxed text-slate-400">{children}</p>}
    </Reveal>
  );
}

function Counter({ to, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (reduce) { setN(to); return; }
    const c = animate(0, to, { duration: 1.6, ease: "easeOut", onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, to, reduce]);
  return <span ref={ref}>{n}{suffix}</span>;
}

/* ---------- 1. STATS ---------- */
export function Stats() {
  const items = [
    { to: SITE.yearsExperience, suffix: "+", label: "Years in textiles" },
    { to: SITE.countriesServed, suffix: "", label: "Countries exported to" },
    { to: 20, suffix: "+", label: "Fabric ranges" },
    { to: 6, suffix: "+", label: "Compositions" },
  ];
  return (
    <section aria-label="Ashva Global in numbers" className="theme-navy border-t border-slate-800 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-2 md:grid-cols-4 gap-y-10">
        {items.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08} className={`text-center px-4 ${i > 0 ? "md:border-l md:border-slate-800" : ""}`}>
            <div className="font-serif text-5xl md:text-6xl text-ink"><Counter to={s.to} suffix={s.suffix} /></div>
            <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- 2. WHY ASHVA ---------- */
export function WhyAshva() {
  const points = [
    { t: "Made to your design", d: "Designs follow your brief. Share a reference and we develop the fabric the way your market wants it." },
    { t: "Shirting and suiting range", d: "Oxford, poplin, chambray, dobby, checks, stripes, linen look, suiting and more from one supplier." },
    { t: "Choice of compositions", d: "100% cotton, poly-cotton, polyester, poly-viscose, linen blends and wool blends." },
    { t: `Exports to ${SITE.countriesServed} countries`, d: "We ship worldwide and know what overseas buyers expect from a supplier." },
    { t: `${SITE.yearsExperience} years of experience`, d: "A decade in the textile trade, working with brands, tailors and wholesalers." },
    { t: "Direct, quick enquiry", d: "Talk to us on WhatsApp or email and get a clear reply, without middlemen." },
  ];
  return (
    <section className="border-b border-slate-800 bg-slate-950 px-6 py-24">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-400">Why Ashva</span>
            <h2 className="mt-4 font-serif text-3xl leading-tight text-ink md:text-4xl">
              Fabrics built around <span className="font-sans font-semibold italic text-amber-400">your requirement</span>
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-slate-400 md:text-base">An exporter that listens first. This is what buyers get when they work with us.</p>
          </div>
        </Reveal>
        <ol className="lg:col-span-8">
          {points.map((p, i) => (
            <Reveal key={p.t} delay={0.04 * i}>
              <li className="group grid grid-cols-[3rem_1fr] gap-4 border-t border-slate-800 py-7 first:border-t-0 first:pt-0 lg:grid-cols-[4rem_1fr]">
                <span className="font-serif text-2xl text-slate-500 transition-colors group-hover:text-amber-400">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-lg font-semibold text-ink">{p.t}</h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-400">{p.d}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- 3. CUSTOM DESIGN (navy band) ---------- */
export function CustomDesign() {
  const img = (f) => `/images/products/shirtingFabrics/${f}`;
  const pics = ["poplin.jpg", "stripe.jpg", "checks-design-1.jpg", "yarn-dyed-dobby-design-1.jpg"];
  const steps = ["Send a photo, swatch or pattern reference", "Choose fabric type and composition", "We develop it and share a quote"];
  return (
    <section className="theme-navy bg-slate-950 py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
        <Reveal>
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-400">Custom Development</span>
          <h2 className="mt-4 font-serif text-3xl md:text-5xl leading-tight text-ink">
            Your design, <span className="font-sans italic font-semibold text-amber-400">our weave.</span>
          </h2>
          <p className="mt-5 text-sm md:text-base leading-relaxed text-slate-300 max-w-lg">
            Every client sells to a different market. So we do not push a fixed catalogue. Tell us the stripe, check, dobby or print you need and we make it.
          </p>
          <ul className="mt-8 space-y-4">
            {steps.map((s) => (
              <li key={s} className="flex items-start gap-3 text-sm text-slate-200">
                <span className="mt-0.5 h-5 w-5 shrink-0 rounded-full bg-amber-500 text-on-accent flex items-center justify-center"><Check size={13} strokeWidth={3} /></span>
                {s}
              </li>
            ))}
          </ul>
          <Link to="/contact" className="group mt-10 inline-flex items-center gap-2 rounded-full bg-amber-500 hover:bg-amber-600 text-on-accent px-7 py-3.5 text-xs font-bold uppercase tracking-[0.15em] transition-all hover:-translate-y-0.5 active:scale-95">
            Share your design <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="grid grid-cols-2 gap-4">
            {pics.map((p, i) => (
              <div key={p} className={`group relative aspect-square overflow-hidden rounded-3xl border border-slate-800 ${i % 2 ? "translate-y-6" : ""}`}>
                <img loading="lazy" decoding="async" src={img(p)} alt="Ashva Global fabric sample" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- 4. PROCESS ---------- */
export function Process() {
  const steps = [
    { t: "Enquiry", d: "Share your requirement on WhatsApp, email or the quote form." },
    { t: "Design & sample", d: "Send your reference. We develop it in the fabric you choose." },
    { t: "Approval", d: "You confirm quality, colour and price before we start." },
    { t: "Production", d: "Fabric is made to your approved specification." },
    { t: "Shipment", d: "Packed and exported to your destination." },
  ];
  return (
    <section className="border-b border-slate-800 bg-slate-950 px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <Heading label="How it works" title="From enquiry to" accent="delivery" />
        <div className="relative">
          <div className="absolute left-0 right-0 top-1.5 hidden h-px bg-slate-800 md:block">
            <motion.div className="h-full origin-left bg-amber-500" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1.6, ease: "easeInOut" }} />
          </div>
          <ol className="grid gap-8 md:grid-cols-5 md:gap-6">
            {steps.map((st, i) => (
              <Reveal key={st.t} delay={i * 0.1}>
                <li className="border-l border-slate-800 pl-5 md:border-l-0 md:pl-0">
                  <span className="relative z-10 hidden h-3 w-3 rounded-full bg-amber-500 md:block" />
                  <p className="font-serif text-3xl text-slate-500 md:mt-5">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-2 text-base font-semibold text-ink">{st.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{st.d}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ---------- 5. FINAL CTA ---------- */
export function FinalCTA() {
  return (
    <section className="bg-slate-950 py-24 px-6">
      <Reveal className="max-w-5xl mx-auto">
        <div className="theme-navy relative overflow-hidden rounded-[2rem] bg-slate-950 px-8 py-16 md:px-16 text-center">
          <h2 className="relative font-serif text-3xl md:text-5xl leading-tight text-ink">
            Tell us the fabric. <span className="font-sans italic font-semibold text-amber-400">We will quote it.</span>
          </h2>
          <p className="relative mt-5 text-sm md:text-base text-slate-300 max-w-xl mx-auto">
            Share your design, quantity and destination. You get a clear reply from our team.
          </p>
          <div className="relative mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-500 hover:bg-amber-600 text-on-accent px-8 py-4 text-xs font-bold uppercase tracking-[0.15em] transition-all hover:-translate-y-0.5 active:scale-95">
              Get a Quote <ArrowUpRight size={15} />
            </Link>
            <a href={waLink("Hello Ashva Global, I want a quote for fabric.")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-600 hover:border-amber-400 text-ink px-8 py-4 text-xs font-bold uppercase tracking-[0.15em] transition-all hover:-translate-y-0.5">
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
