import useSeo from "../hooks/useSeo";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MessageCircle, Mail, Globe, ArrowUpRight } from "lucide-react";
import { SITE } from "../config/site";
import { Reveal, Heading, Stats, FinalCTA } from "../components/HomeSections";

const IMG = (f) => `/images/products/shirtingFabrics/${f}`;

export default function About() {
  useSeo("About Us", "Ashva Global is an exporter of premium shirting and suiting fabrics, serving buyers in 21 countries for over 10 years.");

  const values = [
    { Icon: MessageCircle, t: "We listen first", d: "Every buyer sells to a different market. We start with your requirement, not a fixed catalogue." },
    { Icon: Mail, t: "Clear communication", d: "Direct replies on WhatsApp and email, with clear quotes and no confusion about specifications." },
    { Icon: Globe, t: "Reliable export", d: `Exporting to ${SITE.countriesServed} countries has taught us what overseas buyers expect from a supplier.` },
  ];

  return (
    <div className="bg-slate-950 text-slate-300 overflow-hidden">
      {/* HERO */}
      <section className="theme-navy relative bg-slate-950 pt-40 pb-24 px-6">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="relative mx-auto max-w-5xl">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-400">About Ashva Global</span>
          <h1 className="mt-4 font-serif text-4xl md:text-6xl leading-[1.1] text-ink">
            Fabrics for the world,{" "}
            <span className="font-sans italic font-semibold text-amber-400">made to your brief</span>
          </h1>
          <p className="mt-6 max-w-2xl text-sm md:text-base leading-relaxed text-slate-300">
            We are an exporter of premium shirting and suiting fabrics, working with buyers in {SITE.countriesServed} countries for over {SITE.yearsExperience} years.
          </p>
        </motion.div>
      </section>

      <Stats />

      {/* WHO WE ARE */}
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 lg:grid-cols-2">
        <Reveal>
          <div className="grid grid-cols-2 gap-4">
            <img loading="lazy" decoding="async" src={IMG("poplin.jpg")} alt="Poplin shirting fabric" className="aspect-4/5 w-full rounded-3xl border border-slate-800 object-cover" />
            <img loading="lazy" decoding="async" src={IMG("stripe.jpg")} alt="Striped shirting fabric" className="mt-8 aspect-4/5 w-full rounded-3xl border border-slate-800 object-cover" />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-400">Who we are</span>
          <h2 className="mt-4 font-serif text-3xl md:text-4xl text-ink">A fabric exporter that works to your requirement</h2>
          <div className="mt-6 space-y-4 text-sm md:text-base leading-relaxed text-slate-400">
            <p>Ashva Global exports shirting and suiting fabrics in cotton, poly-cotton, polyester, poly-viscose, linen and wool blends.</p>
            <p>Our designs are not fixed. They depend on what each client asks for. Share a reference, a swatch or a description and we develop the fabric around it.</p>
            <p>After {SITE.yearsExperience} years in the textile trade, we know that a good supplier answers clearly, quotes honestly and delivers what was agreed.</p>
          </div>
          <Link to="/products" className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-ink">
            See our fabrics <ArrowUpRight size={16} className="text-amber-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </Reveal>
      </section>

      {/* VALUES */}
      <section className="theme-navy bg-slate-950 px-6 py-24">
        <div className="mx-auto max-w-7xl">
        <Heading label="How we work" title="What buyers can" accent="expect from us" />
        <div className="grid gap-6 md:grid-cols-3">
          {values.map(({ Icon, t, d }, i) => (
            <Reveal key={t} delay={i * 0.1}>
              <div className="h-full rounded-3xl border border-slate-800 bg-slate-900 p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-amber-500">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-800 bg-slate-950 text-amber-400"><Icon size={22} strokeWidth={1.75} /></div>
                <h3 className="mt-6 text-lg font-semibold text-ink">{t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        </div>
      </section>

      <FinalCTA />
    </div>
  );
}
