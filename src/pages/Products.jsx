import useSeo from "../hooks/useSeo";
import { useState, useMemo, useEffect, useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, Shirt, LayoutGrid, Briefcase, ArrowUpRight, MessageCircle } from "lucide-react";
import { SITE, waLink } from "../config/site";

const PRODUCT_DATA = {
  shirtingFabrics: [
    { name: 'Oxford', compositions: ['CVC', '100% Cotton', '100% Polyester' ], subCategory: 'Uniform' },
    { name: 'Filafil', compositions: ['Poly Cotton (PC)', '100% Cotton'], subCategory: 'Uniform' },
    { name: 'Chambray', compositions: ['Poly Cotton (PC)', '100% Cotton', 'Poly Viscose'], subCategory: 'Uniform' },
    { name: 'Poplin', compositions: ['Poly Cotton (PC)', '100% Cotton', '100% Polyester'], subCategory: 'Uniform' },
    { name: 'Stripe', compositions: ['Poly Cotton (PC)', '100% Cotton', '100% Polyester'], subCategory: 'Micro Stripe & Checks' },
    { name: 'Checks', compositions: ['Poly Cotton (PC)', '100% Cotton', '100% Polyester'], subCategory: 'Micro Stripe & Checks' },
    { name: 'White & Dyed Dobby', compositions: ['Poly Cotton (PC)', '100% Cotton', '100% Polyester'], subCategory: 'White Dobby' },
    { name: 'Yarn Dyed Dobby', compositions: ['Poly Cotton (PC)', '100% Cotton', '100% Polyester'], subCategory: 'Yarn Dyed Dobby' },
    { name: 'Classic Plain', compositions: ['100% Cotton', 'Poly Cotton (PC)', 'Poly Viscose', '100% Polyester'], subCategory: 'Plain' },
    { name: 'Fashion Print', compositions: ['100% Cotton', 'Poly Cotton (PC)', 'Poly Viscose', '100% Polyester'], subCategory: 'Print' },
    { name: 'Jacquard', compositions: ['Poly Cotton (PC)', '100% Cotton'], subCategory: 'Jacquard' },
    { name: 'Embroidery', compositions: ['Poly Cotton (PC)', '100% Cotton'], subCategory: 'Embroidery' },
    { name: 'Linen Look', compositions: ['Cotton Linen', '100% Linen'], subCategory: 'Fancy' },
    { name: 'Fancy Shirting', compositions: ['Jordan', 'Rich Cotton', 'Rich Linean Look'], subCategory: 'Fancy' },
    { name: 'Cationic Premium', compositions: ['Poly Cotton (PC)', '100% Polyester'], subCategory: 'Cationic' },
    { name: 'Lycra Shirting', compositions: ['Poly Cotton (PC)', '100% Polyester', '100% Cotton'], subCategory: 'Fancy' }
  ],
  suitingFabrics: [
    { name: 'Classic Polyester Suiting', compositions: ['100% Polyester'], subCategory: 'Suiting' },
    { name: 'Pure Cotton Suiting', compositions: ['100% Cotton'], subCategory: 'Suiting' },
    { name: 'Poly Viscose Suiting', compositions: ['Poly Viscose'], subCategory: 'Suiting' },
    { name: 'Premium Wool Blend', compositions: ['Wool'], subCategory: 'Suiting' },
    { name: 'Stretch Lycra Suiting', compositions: ['Lycra'], subCategory: 'Suiting' }
  ]
};

const CATEGORIES = [
  { id: "all", name: "All Fabrics", Icon: LayoutGrid },
  { id: "shirtingFabrics", name: "Shirting", Icon: Shirt },
  { id: "suitingFabrics", name: "Suiting", Icon: Briefcase },
];

const slug = (n) => n.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const mainImg = (p, ext) => `/images/products/${p.categoryId}/${slug(p.name)}.${ext}`;
const designImg = (p, i, ext) => `/images/products/${p.categoryId}/${slug(p.name)}-design-${i}.${ext}`;
const enquiry = (p) => `Hello Ashva Global, I am interested in ${p.name} (${p.compositions.join(", ")}). Please share details and a quote.`;

/* Image that tries .jpeg, then .jpg, then shows a tidy placeholder (never a broken icon) */
function FabricImage({ product, className = "" }) {
  const [step, setStep] = useState(0);
  if (step > 1) {
    return (
      <div className="h-full w-full flex flex-col items-center justify-center bg-linear-to-br from-slate-800 to-slate-900 text-center p-4">
        <span className="font-serif text-4xl text-amber-400">{product.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
        <span className="mt-2 text-[10px] uppercase tracking-widest text-slate-400">Photo coming soon</span>
      </div>
    );
  }
  return (
    <img
      loading="lazy" decoding="async"
      src={mainImg(product, step === 0 ? "jpeg" : "jpg")}
      alt={`${product.name} fabric`}
      onError={() => setStep((s) => s + 1)}
      className={className}
    />
  );
}

/* A design variant: tries .jpeg then .jpg, hides itself if neither exists */
function Variant({ product, n, onFail }) {
  const [step, setStep] = useState(0);
  if (step > 1) return null;
  return (
    <div className="group relative aspect-4/5 overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
      <img
        loading="lazy" decoding="async"
        src={designImg(product, n, step === 0 ? "jpeg" : "jpg")}
        alt={`${product.name} design ${n}`}
        onError={() => { if (step === 0) setStep(1); else { setStep(2); onFail(n); } }}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <span className="absolute bottom-2 left-2 rounded-md bg-slate-950/85 px-2 py-0.5 text-[10px] text-slate-200">Design {n}</span>
    </div>
  );
}

function ProductModal({ product, onClose }) {
  const closeRef = useRef(null);
  const [failed, setFailed] = useState({});
  const allFailed = [1, 2, 3].every((n) => failed[n]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-60 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
    >
      <motion.div
        role="dialog" aria-modal="true" aria-label={`${product.name} details`}
        initial={{ scale: 0.96, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-slate-800 bg-slate-900 p-6 md:p-8 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-5">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-amber-400">{product.subCategory}</span>
            <h3 className="mt-1 font-serif text-2xl md:text-3xl text-ink">{product.name}</h3>
          </div>
          <button ref={closeRef} onClick={onClose} aria-label="Close" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-800 bg-slate-950 text-slate-300 hover:text-ink transition-colors">
            <X size={18} />
          </button>
        </div>

        <div className="py-6">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">Designs</p>
          {allFailed ? (
            <div className="mx-auto aspect-4/5 max-w-xs overflow-hidden rounded-xl border border-slate-800">
              <FabricImage product={product} className="h-full w-full object-cover" />
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[1, 2, 3].map((n) => <Variant key={n} product={product} n={n} onFail={(k) => setFailed((f) => ({ ...f, [k]: true }))} />)}
            </div>
          )}
          <p className="mt-4 text-xs text-slate-400">Need a different design? We develop fabric to your reference.</p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950 p-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">Available compositions</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {product.compositions.map((c) => (
              <span key={c} className="rounded-full border border-slate-800 bg-slate-900 px-3 py-1 text-xs text-slate-200">{c}</span>
            ))}
          </div>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <Link to={`/contact?fabric=${encodeURIComponent(product.name)}`} onClick={onClose} className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-500 hover:bg-amber-600 text-on-accent px-6 py-3 text-xs font-bold uppercase tracking-[0.15em] transition-all active:scale-95">
              Request Quote <ArrowUpRight size={14} />
            </Link>
            <a href={waLink(enquiry(product))} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-700 hover:border-amber-400 text-ink px-6 py-3 text-xs font-bold uppercase tracking-[0.15em] transition-colors">
              <MessageCircle size={14} /> WhatsApp Enquiry
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Products() {
  const [params, setParams] = useSearchParams();
  const category = PRODUCT_DATA[params.get("category")] ? params.get("category") : "all";
  const [type, setType] = useState("All");
  const [query, setQuery] = useState(params.get("q") || "");
  const [active, setActive] = useState(null);

  useSeo("Shirting & Suiting Fabrics", "Browse Oxford, poplin, chambray, dobby, checks, linen look and suiting fabrics. Request a quote or enquire on WhatsApp.");

  const base = useMemo(() => {
    const cats = category === "all" ? Object.keys(PRODUCT_DATA) : [category];
    return cats.flatMap((c) => PRODUCT_DATA[c].map((p) => ({ ...p, categoryId: c })));
  }, [category]);

  const types = useMemo(() => ["All", ...new Set(base.map((p) => p.name))], [base]);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return base.filter((p) =>
      (type === "All" || p.name === type) &&
      (!q || [p.name, p.subCategory, ...p.compositions].join(" ").toLowerCase().includes(q))
    );
  }, [base, type, query]);

  const pickCategory = (id) => { setType("All"); setParams(id === "all" ? {} : { category: id }); };
  const clearAll = () => { setQuery(""); setType("All"); setParams({}); };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 selection:bg-amber-500/30">
      {/* HEADER */}
      <header className="theme-navy relative overflow-hidden bg-slate-950 pt-36 pb-28 px-6">
        <div className="relative mx-auto max-w-7xl">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-2xl">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-400">Fabric Collection</span>
            <h1 className="mt-4 font-serif text-4xl md:text-6xl leading-[1.1] text-ink">
              Shirting &amp; suiting,{" "}
              <span className="font-sans italic font-semibold text-amber-400">made to your design</span>
            </h1>
            <p className="mt-5 text-sm md:text-base leading-relaxed text-slate-300">
              Browse our range, open any fabric to see designs and compositions, then ask for a quote. Exporting to {SITE.countriesServed} countries.
            </p>
          </motion.div>
        </div>
      </header>

      {/* CATALOG */}
      <main className="relative z-10 mx-auto max-w-7xl px-6 pb-24">
        <div className="-mt-12 mb-10 rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-xl">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Category">
              {CATEGORIES.map(({ id, name, Icon }) => (
                <button
                  key={id} role="tab" aria-selected={category === id} onClick={() => pickCategory(id)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold uppercase tracking-wider transition-all active:scale-95 ${category === id ? "bg-amber-500 text-on-accent" : "border border-slate-800 bg-slate-950 text-slate-300 hover:border-amber-400"}`}
                >
                  <Icon size={15} /> {name}
                </button>
              ))}
            </div>
            <label className="relative block md:w-72">
              <span className="sr-only">Search fabrics</span>
              <Search size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="search" value={query} onChange={(e) => setQuery(e.target.value)}
                placeholder="Search oxford, linen, cotton…"
                className="w-full rounded-full border border-slate-800 bg-slate-950 py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
              />
            </label>
          </div>

          <div className="mt-4 flex gap-2 overflow-x-auto pb-1 md:flex-wrap md:overflow-visible">
            {types.map((t) => (
              <button
                key={t} onClick={() => setType(t)}
                className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs transition-colors ${type === t ? "border-amber-400 bg-amber-500/10 text-amber-400 font-semibold" : "border-slate-800 bg-slate-950 text-slate-400 hover:text-ink"}`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <p className="mb-6 text-xs uppercase tracking-[0.2em] text-slate-400" aria-live="polite">
          {list.length} {list.length === 1 ? "fabric" : "fabrics"}
        </p>

        {list.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {list.map((p) => (
                <motion.button
                  layout key={`${p.categoryId}-${p.name}`} type="button" onClick={() => setActive(p)}
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }}
                  exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="group overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 text-left transition-all duration-500 hover:-translate-y-1.5 hover:border-amber-500 hover:shadow-xl focus-visible:outline-2"
                >
                  <div className="aspect-4/5 overflow-hidden bg-slate-950">
                    <FabricImage product={p} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  </div>
                  <div className="p-5">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400">{p.subCategory}</span>
                    <h3 className="mt-1.5 font-serif text-lg text-ink">{p.name}</h3>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {p.compositions.slice(0, 2).map((c) => (
                        <span key={c} className="rounded-full border border-slate-800 bg-slate-950 px-2.5 py-0.5 text-[10px] text-slate-400">{c}</span>
                      ))}
                      {p.compositions.length > 2 && <span className="rounded-full px-1.5 py-0.5 text-[10px] text-slate-400">+{p.compositions.length - 2} more</span>}
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-ink transition-all group-hover:gap-2">View designs <ArrowUpRight size={14} /></span>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-800 bg-slate-900 py-20 text-center">
            <Search size={28} className="mx-auto text-slate-500" />
            <h3 className="mt-4 font-serif text-xl text-ink">No fabric found</h3>
            <p className="mt-2 text-sm text-slate-400">Try another word, or tell us what you need and we will source it.</p>
            <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3 px-6">
              <button onClick={clearAll} className="rounded-full border border-slate-700 px-6 py-3 text-xs font-bold uppercase tracking-[0.15em] text-ink hover:border-amber-400">Clear filters</button>
              <Link to="/contact" className="rounded-full bg-amber-500 px-6 py-3 text-xs font-bold uppercase tracking-[0.15em] text-on-accent hover:bg-amber-600">Ask for a custom fabric</Link>
            </div>
          </div>
        )}
      </main>

      <AnimatePresence>
        {active && <ProductModal key={active.name} product={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </div>
  );
}
