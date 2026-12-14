import { useState, useEffect, useRef, useCallback } from "react";
import { useLocation } from "react-router-dom";
import { TABS } from "./Featuresectioncontent";
import "./FeatureSection.css";

const HEADER_OFFSET = 90;

export default function FeatureSection() {
  const [active, setActive] = useState(TABS[0].id);
  const rootRef = useRef(null);
  const { hash, key } = useLocation();

  const t = TABS.find((x) => x.id === active) || TABS[0];

  // href ke hisaab se tab active karo aur section tak scroll karo
  const openByHref = useCallback((href) => {
    const found = TABS.find((x) => x.href === href);
    if (!found) return undefined;
    setActive(found.id);

    return setTimeout(() => {
      const el = rootRef.current;
      if (!el) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const top = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
      window.scrollTo({
        top: Math.max(top, 0),
        behavior: reduce ? "auto" : "smooth",
      });
    }, 150);
  }, []);

  // Router ka link: dusre page se aaye ya isi page par click ho
  useEffect(() => {
    const timer = openByHref(hash);
    return () => clearTimeout(timer);
  }, [hash, key, openByHref]);

  // Purana "switch-tab" event bhi chalta rahega
  useEffect(() => {
    const onSwitch = (e) => {
      openByHref(e.detail);
      window.history.replaceState(window.history.state, "", e.detail);
    };

    window.addEventListener("switch-tab", onSwitch);
    return () => window.removeEventListener("switch-tab", onSwitch);
  }, [openByHref]);

  return (
    <div className="st padd" id="features" ref={rootRef}>
      <div className="st-top container">
        <div className="st-tabs" role="tablist">
          {TABS.map((x) => (
            <button
              key={x.id}
              type="button"
              role="tab"
              aria-selected={x.id === active}
              className={"st-tab" + (x.id === active ? " on" : "")}
              onClick={() => setActive(x.id)}
            >
              {x.label}
            </button>
          ))}
        </div>
      </div>

      <div className="container">
        <div className="st-body" role="tabpanel">
          <div>
            <span className="st-badge">{t.num}</span>
            <h2 className="st-h">{t.title}</h2>
            <p className="st-sub">{t.sub}</p>
            <div className="st-lab">About this</div>
            <p className="st-about">{t.about}</p>
            <div className="st-chips">
              {t.tech.map((c) => (
                <span key={c} className="st-chip">
                  {c}
                </span>
              ))}
            </div>
          </div>

          <div>
            <div className="st-lab">How businesses use it</div>
            <div className="st-grid">
              {t.cards.map((c) => {
                const Icon = c.icon;
                return (
                  <div key={c.t} className="st-card">
                    <div className={"st-ic " + c.c}>
                      <Icon size={20} strokeWidth={2.2} />
                    </div>
                    <h3 className="st-ct">{c.t}</h3>
                    <p className="st-cd">{c.d}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}