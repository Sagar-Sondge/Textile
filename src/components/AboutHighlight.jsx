import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { SITE } from "../config/site";
import { Reveal } from "./HomeSections";

const FEATURES = [
  { t: "Cotton, blends & linen", d: "100% cotton, poly-cotton, poly-viscose, polyester, linen and wool blends." },
  { t: "Made to your design", d: "Stripes, checks, dobby, prints and plains. The design follows your brief." },
  { t: "Shirting and suiting", d: "One supplier for both ranges, for brands, tailors and wholesalers." },
  { t: "Export ready", d: `Shipping to ${SITE.countriesServed} countries for over ${SITE.yearsExperience} years.` },
];

export default function AboutHighlight() {
  return (
    <section className="relative overflow-hidden border-b border-slate-800 bg-slate-950 py-24 md:py-32">

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
        {/* TEXT */}
        <div>
          <Reveal className="flex items-center gap-3">
            <span className="h-0.5 w-12 bg-amber-500" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-400">Premium shirting collections</span>
          </Reveal>

          <Reveal delay={0.05}>
            <h2 className="mt-6 font-serif text-3xl leading-tight text-ink md:text-5xl">
              Fabrics chosen for{" "}
              <span className="font-sans font-semibold italic text-amber-400">comfort and finish</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-6 text-base leading-relaxed text-slate-300 md:text-lg">
              Ashva Global exports shirting and suiting fabrics for fashion brands, custom tailors and uniform makers. Tell us the weave, colour and composition you need and we supply it to your requirement.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <dl className="mt-8 grid gap-x-8 gap-y-6 border-t border-slate-800 pt-8 sm:grid-cols-2">
              {FEATURES.map((f) => (
                <div key={f.t}>
                  <dt className="text-sm font-bold uppercase tracking-wider text-amber-400">{f.t}</dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-slate-400">{f.d}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.2} className="mt-10 flex flex-wrap items-center gap-6">
            <Link to="/products" className="group inline-flex items-center gap-2 rounded-full bg-amber-500 px-7 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-on-accent transition-all hover:-translate-y-0.5 hover:bg-amber-600 active:scale-95">
              Explore fabrics <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <Link to="/about" className="text-sm font-semibold text-ink underline decoration-amber-500 decoration-2 underline-offset-8 transition-colors hover:text-amber-400">
              Our story
            </Link>
          </Reveal>
        </div>

        {/* IMAGES */}
        <Reveal delay={0.1} className="relative mx-auto aspect-square w-full max-w-lg lg:aspect-auto lg:h-[34rem] lg:max-w-none">
          <div className="absolute right-0 top-0 z-10 aspect-4/3 w-4/5 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 p-2 shadow-2xl">
            <img loading="lazy" decoding="async" src="/images/products/shirtingFabrics/yarn-dyed-dobby-design-1.jpg" alt="Yarn dyed dobby shirting fabric" className="h-full w-full rounded-xl object-cover" />
          </div>
          <div className="group absolute bottom-0 left-0 z-20 aspect-4/3 w-[70%] rounded-2xl border border-slate-800 bg-slate-900 p-2 shadow-2xl">
            <img loading="lazy" decoding="async" src="/about_highlight.webp" alt="Close-up of flowing fabric" className="h-full w-full rounded-xl object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
            <div className="absolute -bottom-3 -left-3 flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900 px-4 py-2.5 shadow-xl">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-ink">Made to order</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
