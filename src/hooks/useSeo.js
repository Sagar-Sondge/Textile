import { useEffect } from "react";

function meta(selector, attr, key, value) {
  let el = document.head.querySelector(selector);
  if (!el) { el = document.createElement("meta"); el.setAttribute(attr, key); document.head.appendChild(el); }
  el.setAttribute("content", value);
}

// Sets the tab title, search description and social-share text for the current page.
export default function useSeo(title, description, { noindex = false } = {}) {
  useEffect(() => {
    const full = title ? `${title} | Ashva Global` : "Ashva Global | Premium Shirting & Suiting Fabric Exporters";
    document.title = full;
    meta('meta[name="description"]', "name", "description", description);
    meta('meta[property="og:title"]', "property", "og:title", full);
    meta('meta[property="og:description"]', "property", "og:description", description);
    meta('meta[name="robots"]', "name", "robots", noindex ? "noindex" : "index, follow");
  }, [title, description, noindex]);
}
