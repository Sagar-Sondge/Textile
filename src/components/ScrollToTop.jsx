import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Jump to top on every route change (hash links still work)
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);
  return null;
}
