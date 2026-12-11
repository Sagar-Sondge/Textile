import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";

const PRODUCT_LINKS = [
  { name: "All Fabrics", path: "/products" },
  { name: "Shirting Fabrics", path: "/products?category=shirtingFabrics" },
  { name: "Suiting Fabrics", path: "/products?category=suitingFabrics" },
];

const NAV = [
  { name: "Home", path: "/" },
  { name: "Products", path: "/products", children: PRODUCT_LINKS },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const close = () => { setMenuOpen(false); setDropOpen(false); };
  const isActive = (p) => (p === "/" ? pathname === "/" : pathname.startsWith(p));

  return (
    <nav
      className={`theme-navy fixed top-0 left-0 w-full z-50 backdrop-blur-xl border-b border-slate-800 transition-all duration-500 ${
        scrolled ? "bg-slate-950/95 shadow-2xl" : "bg-slate-950/75"
      }`}
    >
      <div className={`max-w-7xl mx-auto px-6 flex items-center justify-between transition-all duration-500 ${scrolled ? "py-1.5" : "py-3"}`}>
        {/* BRAND */}
        <Link to="/" onClick={close} aria-label="Ashva Global home" className="flex items-center gap-3 group select-none">
          <div className="h-11 w-11 flex items-center justify-center overflow-hidden rounded-xl bg-slate-900/60 p-1 border border-slate-800 group-hover:border-amber-500/50 transition-colors duration-500">
            <img src="/logo_03.png" alt="" className="h-full w-full object-contain mix-blend-lighten scale-110 group-hover:scale-125 transition-transform duration-500" />
          </div>
          <div className="flex flex-col">
            <span className="font-black text-2xl tracking-wider leading-none text-slate-100">ASHVA</span>
            <span className="font-bold text-[11px] tracking-[0.2em] leading-none mt-1.5 text-amber-400">GLOBAL</span>
          </div>
        </Link>

        {/* DESKTOP */}
        <div className="hidden md:flex items-center gap-9">
          <ul className="flex items-center gap-9 font-semibold tracking-wider text-xs uppercase">
            {NAV.map((l) => (
              <li
                key={l.name}
                className="relative"
                onMouseEnter={() => l.children && setDropOpen(true)}
                onMouseLeave={() => l.children && setDropOpen(false)}
                onFocus={() => l.children && setDropOpen(true)}
                onBlur={(e) => l.children && !e.currentTarget.contains(e.relatedTarget) && setDropOpen(false)}
              >
                <Link
                  to={l.path}
                  className={`group relative flex items-center gap-1 py-2 transition-colors duration-300 ${isActive(l.path) ? "text-amber-400" : "text-slate-400 hover:text-ink"}`}
                >
                  {l.name}
                  {l.children && <ChevronDown size={13} className={`transition-transform duration-300 ${dropOpen ? "rotate-180" : ""}`} />}
                  <span className={`absolute left-0 -bottom-0.5 h-0.5 bg-amber-500 transition-all duration-300 ${isActive(l.path) ? "w-full" : "w-0 group-hover:w-full"}`} />
                </Link>

                <AnimatePresence>
                  {l.children && dropOpen && (
                    <motion.ul
                      initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-0 top-full pt-3 w-56"
                    >
                      <div className="rounded-2xl bg-slate-950 border border-slate-800 shadow-2xl p-2">
                        {l.children.map((c) => (
                          <li key={c.name}>
                            <Link to={c.path} onClick={close} className="block px-4 py-3 rounded-xl text-[11px] text-slate-300 hover:bg-slate-900 hover:text-amber-400 transition-colors">
                              {c.name}
                            </Link>
                          </li>
                        ))}
                      </div>
                    </motion.ul>
                  )}
                </AnimatePresence>
              </li>
            ))}
          </ul>

          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-amber-500 hover:bg-amber-400 text-on-accent px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.15em] transition-all duration-300 hover:-translate-y-0.5 active:scale-95"
          >
            Get Quote
            <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* MOBILE TOGGLE */}
        <button
          className="md:hidden p-2.5 -mr-2 text-slate-300 hover:text-ink transition-colors"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden bg-slate-950 border-b border-slate-800"
          >
            <ul className="flex flex-col gap-1 px-6 pb-6 pt-2 font-semibold tracking-wider text-xs uppercase">
              {NAV.map((l) => (
                <li key={l.name}>
                  <Link to={l.path} onClick={close} className={`block py-3.5 px-4 rounded-xl transition-colors ${isActive(l.path) ? "bg-amber-500/10 text-amber-400 border-l-2 border-amber-500" : "text-slate-300 hover:bg-slate-900 hover:text-ink"}`}>
                    {l.name}
                  </Link>
                  {l.children && (
                    <div className="ml-6 border-l border-slate-800">
                      {l.children.slice(1).map((c) => (
                        <Link key={c.name} to={c.path} onClick={close} className="block py-2.5 px-4 text-[11px] normal-case tracking-normal text-slate-400 hover:text-amber-400">
                          {c.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </li>
              ))}
              <li className="pt-3">
                <Link to="/contact" onClick={close} className="block text-center rounded-full bg-amber-500 text-on-accent py-3.5 font-bold tracking-[0.15em]">Get Quote</Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
