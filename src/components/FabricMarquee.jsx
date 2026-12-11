const ITEMS = ["Oxford","Poplin","Chambray","Filafil","Yarn Dyed Dobby","White Dobby","Micro Stripes","Classic Checks","Linen Look","Denim","Poly Viscose Suiting","100% Cotton"];

export default function FabricMarquee() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <section aria-label="Fabric range" className="marquee theme-navy relative bg-slate-950 border-y border-slate-800 py-6 overflow-hidden">
      <div className="absolute inset-y-0 left-0 w-24 bg-linear-to-r from-slate-950 to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-24 bg-linear-to-l from-slate-950 to-transparent z-10 pointer-events-none" />
      <div className="flex gap-12 animate-marquee">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-12 text-xs md:text-sm font-semibold uppercase tracking-[0.2em] text-slate-500 whitespace-nowrap">
            {t}<span className="w-1.5 h-1.5 rounded-full bg-amber-500/60" />
          </span>
        ))}
      </div>
    </section>
  );
}
