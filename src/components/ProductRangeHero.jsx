import { Link } from "react-router-dom";
import { Reveal } from "./HomeSections";

const IMG = (f) => `/images/products/shirtingFabrics/${f}`;

function RangeLink({ to, children, align }) {
  return (
    <Link to={to} className={`group inline-flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-amber-400 transition-colors hover:text-ink ${align}`}>
      <span>{children}</span>
      <span className="h-px w-8 bg-current transition-all duration-300 group-hover:w-12" />
    </Link>
  );
}

export default function ProductRangeHero() {
  return (
    <section className="relative w-full overflow-hidden border-b border-slate-800 theme-navy bg-slate-950 px-6 py-24 md:px-12">

      <div className="relative z-10 mx-auto max-w-7xl">
        <Reveal className="mb-16 text-center md:mb-24">
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-amber-400">Our range</p>
          <h2 className="font-serif text-3xl text-ink md:text-5xl">
            Product <span className="font-sans font-semibold italic text-amber-400">Range</span>
          </h2>
          <div className="mx-auto mt-6 h-px w-16 bg-slate-700" />
        </Reveal>

        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="order-2 flex flex-col items-center text-center lg:order-1 lg:col-span-3 lg:items-end lg:text-right">
            <span className="mb-2 text-[10px] font-bold uppercase tracking-[0.25em] text-slate-500">01 / Shirting</span>
            <h3 className="mb-4 font-serif text-2xl text-ink">Shirting Fabrics</h3>
            <p className="mb-6 max-w-xs text-sm leading-relaxed text-slate-400">Oxford, poplin, chambray, stripes, checks, dobby, jacquard and linen look, for formal, casual and uniform shirts.</p>
            <RangeLink to="/products?category=shirtingFabrics">Explore range</RangeLink>
          </Reveal>

          {/* Fabric swatch stack (own photos) */}
          <Reveal delay={0.1} className="order-1 lg:order-2 lg:col-span-6">
            <div className="relative mx-auto h-80 w-full max-w-md md:h-[28rem]">
              <img loading="lazy" decoding="async" src={IMG("stripe.jpg")} alt="Striped shirting fabric" className="absolute left-0 top-10 h-3/4 w-[55%] -rotate-6 rounded-2xl border-4 border-slate-900 object-cover shadow-xl" />
              <img loading="lazy" decoding="async" src={IMG("checks-design-1.jpg")} alt="Checked shirting fabric" className="absolute right-0 top-14 h-3/4 w-[55%] rotate-6 rounded-2xl border-4 border-slate-900 object-cover shadow-xl" />
              <img loading="lazy" decoding="async" src={IMG("poplin.jpg")} alt="Poplin shirting fabric" className="absolute left-1/2 top-0 z-10 h-[88%] w-[58%] -translate-x-1/2 rounded-2xl border-4 border-slate-900 object-cover shadow-2xl" />
              <div className="absolute -bottom-2 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-slate-800 bg-slate-900 px-5 py-2.5 shadow-xl">
                <span className="text-[10px] font-bold uppercase tracking-widest text-ink">20+ fabric ranges</span>
              </div>
            </div>
          </Reveal>

          <Reveal className="order-3 flex flex-col items-center text-center lg:col-span-3 lg:items-start lg:text-left">
            <span className="mb-2 text-[10px] font-bold uppercase tracking-[0.25em] text-slate-500">02 / Suiting</span>
            <h3 className="mb-4 font-serif text-2xl text-ink">Suiting Fabrics</h3>
            <p className="mb-6 max-w-xs text-sm leading-relaxed text-slate-400">Polyester, cotton, poly-viscose, wool blend and stretch suiting for trousers, suits and uniforms.</p>
            <RangeLink to="/products?category=suitingFabrics">Explore range</RangeLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
