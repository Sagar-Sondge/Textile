// ============================================================
//  ASHVA GLOBAL — single source of truth.
//  TODO (update at the end): phone, whatsapp, email, address, mapQuery
// ============================================================
export const SITE = {
  name: "Ashva Global",
  tagline: "Premium Shirting & Suiting Fabric Exporters",
  phone: "+91 96196 28254",          // TODO: confirm
  phoneHref: "+919619628254",        // TODO: confirm
  whatsapp: "919619628254",          // country code + number, no + or spaces. TODO: confirm
  email: "info@ashvaglobal.com",     // TODO: confirm
  address: "Mumbai, Maharashtra, India", // TODO: full address
  mapQuery: "Mumbai, Maharashtra, India",
  social: [], // TODO: e.g. { name: "LinkedIn", href: "https://linkedin.com/company/..." }
  siteUrl: "https://ashva-global.vercel.app", // TODO: update if you get a custom domain
  hours: "Mon – Sat, 9:00 AM – 7:00 PM IST", // TODO: confirm
  yearsExperience: 10,
  countriesServed: 21,
  waMessage: "Hello Ashva Global, I would like to enquire about your fabrics.",
};
export const waLink = (msg = SITE.waMessage) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
