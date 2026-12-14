import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToHash() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }

    // Section data load hone ke baad aa sakta hai, isliye retry
    let tries = 0;
    const timer = setInterval(() => {
      const el = document.getElementById(hash.slice(1));
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      if (el || ++tries > 20) clearInterval(timer);
    }, 100);

    return () => clearInterval(timer);
  }, [pathname, hash, key]);

  return null;
}