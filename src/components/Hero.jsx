import { Link } from "react-router-dom";
import { SITE } from "../config/site";

export default function Hero() {
  return (
    <section className="relative flex min-h-svh items-center justify-center overflow-hidden bg-slate-950 px-6 pb-24 pt-32 text-center">
      {/* Full background image with a slow zoom */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="/hero_bg.webp"
          alt=""
          fetchPriority="high"
          className="h-full w-full animate-kenburns object-cover object-center"
        />
      </div>

      {/* Cream overlay (page colour) keeps the navy text readable; fades into the next section */}
      <div className="absolute inset-0 bg-slate-950/70" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-slate-950 to-transparent" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center">
        <p className="opacity-0 animate-fade-in-up flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-ink">
          <span className="h-px w-10 bg-amber-500" />
          Fabric exporters
          <span className="h-px w-10 bg-amber-500" />
        </p>

        <h1 className="opacity-0 animate-fade-in-up animation-delay-200 mt-6 font-serif text-4xl leading-[1.1] text-ink sm:text-5xl md:text-6xl">
          Premium shirting &amp; suiting,{" "}
          <span className="font-sans font-semibold italic text-amber-400">made to your design</span>
        </h1>

        <p className="opacity-0 animate-fade-in-up animation-delay-400 mt-6 max-w-xl text-base font-medium leading-relaxed text-ink md:text-lg">
          We export fabric to buyers in {SITE.countriesServed} countries. Send us your reference and we develop it in the composition you need.
        </p>

        <div className="opacity-0 animate-fade-in-up animation-delay-400 mt-10 flex w-full flex-col justify-center gap-4 sm:w-auto sm:flex-row">
          <Link to="/products" className="inline-flex items-center justify-center rounded-full bg-amber-500 px-8 py-4 text-xs font-bold uppercase tracking-[0.15em] text-on-accent transition-colors hover:bg-amber-600">
            Explore fabrics
          </Link>
          <Link to="/contact" className="inline-flex items-center justify-center rounded-full border border-slate-100 px-8 py-4 text-xs font-bold uppercase tracking-[0.15em] text-ink transition-colors hover:bg-slate-100 hover:text-slate-950">
            Request a quote
          </Link>
        </div>
      </div>
    </section>
  );
}
