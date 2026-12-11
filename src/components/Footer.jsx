import { Link } from "react-router-dom";
import { MapPin, Phone, Mail } from "lucide-react";
import { SITE } from "../config/site";
import { Reveal } from "./HomeSections";

const NAV = [
  { label: "Home", to: "/" },
  { label: "Products", to: "/products" },
  { label: "About Us", to: "/about" },
  { label: "Contact", to: "/contact" },
];
const FABRICS = [
  { label: "Shirting Fabrics", to: "/products?category=shirtingFabrics" },
  { label: "Suiting Fabrics", to: "/products?category=suitingFabrics" },
  { label: "Linen Look", to: "/products?q=linen" },
  { label: "Cotton Fabrics", to: "/products?q=cotton" },
];

const linkCls = "group flex items-center gap-1.5 transition-colors duration-300 hover:text-amber-400";
const Dash = () => <span className="h-px w-0 bg-amber-400 transition-all duration-300 group-hover:w-2" />;
const Head = ({ children }) => <h3 className="border-b border-slate-800 pb-2 text-sm font-bold uppercase tracking-widest text-ink">{children}</h3>;

export default function Footer() {
  return (
    <footer className="theme-navy relative w-full overflow-hidden border-t border-slate-800 bg-slate-950 px-6 py-16 text-slate-400 md:px-12">

      <div className="relative z-10 mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <Reveal className="space-y-4">
          <h2 className="font-serif text-2xl text-ink">
            Ashva <span className="font-sans font-semibold italic text-amber-400">Global</span>
          </h2>
          <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">{SITE.tagline}</p>
          <p className="max-w-xs text-sm leading-relaxed text-slate-400">
            Exporting to {SITE.countriesServed} countries for over {SITE.yearsExperience} years. Fabrics made to your design.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="space-y-4">
          <Head>Quick links</Head>
          <ul className="space-y-2.5 text-sm">
            {NAV.map((l) => <li key={l.label}><Link to={l.to} className={linkCls}><Dash />{l.label}</Link></li>)}
          </ul>
        </Reveal>

        <Reveal delay={0.16} className="space-y-4">
          <Head>Fabrics</Head>
          <ul className="space-y-2.5 text-sm">
            {FABRICS.map((l) => <li key={l.label}><Link to={l.to} className={linkCls}><Dash />{l.label}</Link></li>)}
          </ul>
        </Reveal>

        <Reveal delay={0.24} className="space-y-4">
          <Head>Contact</Head>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3"><MapPin size={16} className="mt-0.5 shrink-0 text-amber-400" /><span>{SITE.address}</span></li>
            <li className="flex items-center gap-3"><Phone size={16} className="shrink-0 text-amber-400" /><a href={`tel:${SITE.phoneHref}`} className="transition-colors hover:text-ink">{SITE.phone}</a></li>
            <li className="flex items-center gap-3"><Mail size={16} className="shrink-0 text-amber-400" /><a href={`mailto:${SITE.email}`} className="break-all transition-colors hover:text-ink">{SITE.email}</a></li>
          </ul>
          {SITE.social.length > 0 && (
            <div className="flex gap-4 pt-1">
              {SITE.social.map((s) => (
                <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className="text-[11px] font-medium uppercase tracking-wider transition-colors hover:text-amber-400">{s.name}</a>
              ))}
            </div>
          )}
        </Reveal>
      </div>

      <div className="relative z-10 mx-auto mt-12 flex max-w-7xl flex-col items-center justify-between gap-2 border-t border-slate-800 pt-6 text-[11px] uppercase tracking-widest text-slate-500 sm:flex-row">
        <span>© {new Date().getFullYear()} Ashva Global. All rights reserved.</span>
        <span>Shirting &amp; suiting fabric exporters</span>
      </div>
    </footer>
  );
}
