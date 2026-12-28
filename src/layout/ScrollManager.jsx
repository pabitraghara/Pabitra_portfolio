import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * On route change: scroll to the #hash target if there is one (e.g. "/#resume"),
 * otherwise back to the top of the page.
 */
const ScrollManager = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
};

export default ScrollManager;
