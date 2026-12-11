import useSeo from "../hooks/useSeo";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";
import { MapPin, Phone, Mail, Clock, MessageCircle, Check } from "lucide-react";
import { SITE, waLink } from "../config/site";

const getEJ = () => ({
  service: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  template: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  key: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
});
const EMPTY = { name: "", company: "", email: "", phone: "", country: "", fabric: "", quantity: "", message: "", website: "" };

export function validate(f) {
  const e = {};
  if (!f.name.trim()) e.name = "Please enter your name";
  if (!f.email.trim()) e.email = "Please enter your email";
  else if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = "Enter a valid email";
  if (!f.phone.trim()) e.phone = "Add a phone or WhatsApp number";
  else if (f.phone.replace(/\D/g, "").length < 8) e.phone = "Number looks too short";
  if (!f.country.trim()) e.country = "Which country are you in?";
  if (f.message.trim().length < 10) e.message = "Please write at least 10 characters";
  return e;
}

const input = (err) =>
  `w-full rounded-xl border bg-slate-950 px-4 py-3.5 text-sm text-ink placeholder:text-slate-500 outline-none transition-colors focus:border-amber-400 ${err ? "border-red-500" : "border-slate-800"}`;

function Field({ label, name, error, children }) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.15em] text-slate-400">{label}</label>
      {children}
      {error && <p id={`${name}-err`} className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}

export default function Contact() {
  const [params] = useSearchParams();
  const [form, setForm] = useState({ ...EMPTY, fabric: params.get("fabric") || "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error | whatsapp

  useSeo("Contact & Get a Quote", "Request a quote for shirting or suiting fabrics. Share your design, quantity and destination and we will reply.");

  const set = (e) => { setForm((f) => ({ ...f, [e.target.name]: e.target.value })); setErrors((x) => ({ ...x, [e.target.name]: "" })); };

  const summary = () =>
    `Hello Ashva Global, I would like a quote.\nName: ${form.name}\nCompany: ${form.company || "-"}\nCountry: ${form.country}\nFabric: ${form.fabric || "-"}\nQuantity: ${form.quantity || "-"}\nPhone: ${form.phone}\nEmail: ${form.email}\n${form.message}`;

  async function submit(e) {
    e.preventDefault();
    if (form.website) return; // honeypot: bots fill this hidden field
    const err = validate(form);
    if (Object.keys(err).length) { setErrors(err); document.getElementById(Object.keys(err)[0])?.focus(); return; }
    const EJ = getEJ();
    if (!EJ.service || !EJ.template || !EJ.key) {
      // EmailJS not configured yet: send the enquiry through WhatsApp instead of losing it
      window.open(waLink(summary()), "_blank", "noopener");
      setStatus("whatsapp"); return;
    }
    setStatus("sending");
    try {
      await emailjs.send(EJ.service, EJ.template, {
        from_name: form.name, company: form.company, from_email: form.email, reply_to: form.email,
        phone: form.phone, country: form.country, fabric: form.fabric, quantity: form.quantity, message: form.message,
      }, { publicKey: EJ.key });
      setStatus("sent"); setForm(EMPTY);
    } catch {
      setStatus("error");
    }
  }

  const info = [
    { Icon: MapPin, label: "Address", value: SITE.address },
    { Icon: Phone, label: "Phone", value: SITE.phone, href: `tel:${SITE.phoneHref}` },
    { Icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
    { Icon: Clock, label: "Working hours", value: SITE.hours },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 selection:bg-amber-500/30">
      <header className="theme-navy relative overflow-hidden bg-slate-950 pt-36 pb-28 px-6">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="relative mx-auto max-w-7xl">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-400">Contact</span>
          <h1 className="mt-4 max-w-2xl font-serif text-4xl md:text-6xl leading-[1.1] text-ink">
            Tell us what you need,{" "}
            <span className="font-sans italic font-semibold text-amber-400">we will quote it</span>
          </h1>
          <p className="mt-5 max-w-xl text-sm md:text-base text-slate-300">Share the fabric, quantity and destination. A clear reply comes from our team.</p>
        </motion.div>
      </header>

      <main className="relative z-10 mx-auto grid max-w-7xl gap-10 px-6 pb-24 lg:grid-cols-5">
        {/* FORM */}
        <form onSubmit={submit} noValidate className="-mt-12 rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl md:p-10 lg:col-span-3">
          <AnimatePresence mode="wait">
            {status === "sent" || status === "whatsapp" ? (
              <motion.div key="ok" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="py-16 text-center" role="status">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-600 text-white"><Check size={30} strokeWidth={3} /></div>
                <h2 className="mt-6 font-serif text-2xl text-ink">{status === "sent" ? "Enquiry sent" : "Continue on WhatsApp"}</h2>
                <p className="mx-auto mt-3 max-w-sm text-sm text-slate-400">
                  {status === "sent" ? "Thank you. We will reply to your email shortly." : "WhatsApp has opened with your enquiry filled in. Press send there to reach us."}
                </p>
                <button type="button" onClick={() => { setStatus("idle"); setForm(EMPTY); }} className="mt-8 rounded-full border border-slate-700 px-6 py-3 text-xs font-bold uppercase tracking-[0.15em] text-ink hover:border-amber-400">Send another enquiry</button>
              </motion.div>
            ) : (
              <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
                <h2 className="font-serif text-2xl text-ink">Request a quote</h2>
                {/* honeypot */}
                <input type="text" name="website" value={form.website} onChange={set} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Name *" name="name" error={errors.name}><input id="name" name="name" value={form.name} onChange={set} autoComplete="name" aria-invalid={!!errors.name} className={input(errors.name)} placeholder="Your name" /></Field>
                  <Field label="Company" name="company"><input id="company" name="company" value={form.company} onChange={set} autoComplete="organization" className={input()} placeholder="Company name" /></Field>
                  <Field label="Email *" name="email" error={errors.email}><input id="email" name="email" type="email" value={form.email} onChange={set} autoComplete="email" aria-invalid={!!errors.email} className={input(errors.email)} placeholder="you@company.com" /></Field>
                  <Field label="Phone / WhatsApp *" name="phone" error={errors.phone}><input id="phone" name="phone" type="tel" value={form.phone} onChange={set} autoComplete="tel" aria-invalid={!!errors.phone} className={input(errors.phone)} placeholder="+country code number" /></Field>
                  <Field label="Country *" name="country" error={errors.country}><input id="country" name="country" value={form.country} onChange={set} autoComplete="country-name" aria-invalid={!!errors.country} className={input(errors.country)} placeholder="Where should we ship?" /></Field>
                  <Field label="Fabric" name="fabric"><input id="fabric" name="fabric" value={form.fabric} onChange={set} className={input()} placeholder="e.g. Oxford, Poplin, Suiting" /></Field>
                </div>
                <Field label="Approx. quantity" name="quantity"><input id="quantity" name="quantity" value={form.quantity} onChange={set} className={input()} placeholder="e.g. 5,000 metres" /></Field>
                <Field label="Message *" name="message" error={errors.message}><textarea id="message" name="message" rows={5} value={form.message} onChange={set} aria-invalid={!!errors.message} className={input(errors.message)} placeholder="Describe your design, composition or any reference…" /></Field>

                {status === "error" && (
                  <p role="alert" className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-700">
                    Could not send right now. Please try again, or message us on WhatsApp.
                  </p>
                )}
                <button type="submit" disabled={status === "sending"} className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-amber-500 px-8 py-4 text-xs font-bold uppercase tracking-[0.15em] text-on-accent transition-all hover:bg-amber-600 active:scale-95 disabled:opacity-70 sm:w-auto">
                  {status === "sending" ? (<><span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" /> Sending…</>) : "Send enquiry"}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </form>

        {/* INFO */}
        <aside className="space-y-4 lg:col-span-2 lg:pt-8">
          {info.map(({ Icon, label, value, href }) => (
            <div key={label} className="flex items-start gap-4 rounded-2xl border border-slate-800 bg-slate-900 p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-800 bg-slate-950 text-amber-400"><Icon size={18} /></div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">{label}</p>
                {href ? <a href={href} className="mt-1 block text-sm font-medium text-ink hover:text-amber-400">{value}</a> : <p className="mt-1 text-sm font-medium text-ink">{value}</p>}
              </div>
            </div>
          ))}
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-2xl bg-emerald-700 px-5 py-4 text-sm font-semibold text-white transition-colors hover:bg-emerald-800">
            <MessageCircle size={18} /> Chat on WhatsApp
          </a>
          <div className="overflow-hidden rounded-2xl border border-slate-800">
            <iframe title="Ashva Global location" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-56 w-full" src={`https://www.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&output=embed`} />
          </div>
        </aside>
      </main>
    </div>
  );
}
