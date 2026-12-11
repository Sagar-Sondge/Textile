import { Link } from "react-router-dom";
import useSeo from "../hooks/useSeo";

export default function NotFound() {
  useSeo("Page not found", "This page does not exist. Browse our shirting and suiting fabrics instead.", { noindex: true });
  return (
    <section className="theme-navy flex min-h-screen items-center justify-center bg-slate-950 px-6 pt-24 text-center">
      <div>
        <p className="font-serif text-8xl text-amber-400 md:text-9xl">404</p>
        <h1 className="mt-4 font-serif text-3xl text-ink md:text-4xl">Page not found</h1>
        <p className="mx-auto mt-4 max-w-md text-sm text-slate-300">The page you are looking for may have moved. Let us take you somewhere useful.</p>
        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <Link to="/" className="rounded-full bg-amber-500 px-8 py-4 text-xs font-bold uppercase tracking-[0.15em] text-on-accent transition-colors hover:bg-amber-600">Back to Home</Link>
          <Link to="/products" className="rounded-full border border-slate-600 px-8 py-4 text-xs font-bold uppercase tracking-[0.15em] text-ink transition-colors hover:border-amber-400">View Fabrics</Link>
        </div>
      </div>
    </section>
  );
}
