// src/components/LazySection.jsx
import { Suspense, useEffect, useRef, useState } from "react";

// Renders its children once the section is near the viewport.
// - rootMargin starts rendering well before the section scrolls into view.
// - Until then, a placeholder keeps some height so the page doesn't jump.
// - Each section has its own Suspense, so a lazy chunk that is still
//   downloading never blanks out the sections around it.
export default function LazySection({ children, rootMargin = "1200px", minHeight = 480 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  // A page can render every section early (after preloading their code)
  // by firing this event, so the page reaches its full height straight away.
  useEffect(() => {
    const showAll = () => setVisible(true);
    if (window.__lazySectionsShown) showAll();
    window.addEventListener("lazysections:show", showAll);
    return () => window.removeEventListener("lazysections:show", showAll);
  }, []);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [rootMargin]);

  const placeholder = <div style={{ minHeight }} aria-hidden="true" />;

  return (
    <div ref={ref}>
      {visible ? <Suspense fallback={placeholder}>{children}</Suspense> : placeholder}
    </div>
  );
}
