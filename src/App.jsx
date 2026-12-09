import React, { useEffect, useState } from "react";
import {
  Rocket,
  Globe,
  Smartphone,
  Sparkles,
  ShieldCheck,
  Zap,
} from "lucide-react";

// Koi bhi URL open ho (/, /about, /abc/xyz), hamesha Coming Soon page hi dikhega.

// Yahan apni launch date likho (YYYY-MM-DDTHH:MM:SS)
const LAUNCH_DATE = new Date("2027-01-15T00:00:00");

const chips = [
  { id: "web", icon: Globe, label: "Websites" },
  { id: "apps", icon: Smartphone, label: "Mobile Apps" },
  { id: "ai", icon: Sparkles, label: "AI Solutions" },
];

const css = `
@import url("https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap");

.cs-page, .cs-page *, .cs-page *::before, .cs-page *::after { box-sizing: border-box; }

.cs-page {
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 100vh;
  padding: 48px 24px;
  font-family: "Plus Jakarta Sans", "Segoe UI", Arial, sans-serif;
  color: #ffffff;
  background:
    radial-gradient(900px 500px at 85% 0%, rgba(255, 106, 19, 0.22), transparent 60%),
    radial-gradient(800px 500px at 0% 100%, rgba(63, 160, 255, 0.25), transparent 60%),
    linear-gradient(160deg, #060d26 0%, #0b1a46 55%, #10265f 100%);
}

.cs-page .cs-grid-bg {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px);
  background-size: 56px 56px;
  -webkit-mask-image: radial-gradient(ellipse at center, #000 30%, transparent 75%);
  mask-image: radial-gradient(ellipse at center, #000 30%, transparent 75%);
}

.cs-page .cs-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(90px);
  animation: cs-orb 14s ease-in-out infinite;
}
.cs-page .cs-orb.one { top: -140px; right: -100px; width: 420px; height: 420px; background: rgba(255,106,19,0.35); }
.cs-page .cs-orb.two { bottom: -160px; left: -120px; width: 480px; height: 480px; background: rgba(63,160,255,0.30); animation-delay: -5s; }
.cs-page .cs-orb.three { top: 40%; left: 42%; width: 260px; height: 260px; background: rgba(139,92,246,0.22); animation-delay: -9s; }

.cs-page .cs-wrap {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 1160px;
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 56px;
  align-items: center;
}

/* ---------- left ---------- */
.cs-page .cs-pill {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 9px 20px;
  border-radius: 999px;
  background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.18);
  font-size: 12.5px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #ffd9bd;
}
.cs-page .cs-dot {
  width: 9px; height: 9px; border-radius: 50%;
  background: #ff8a3d;
  animation: cs-pulse 1.8s ease-out infinite;
}

.cs-page .cs-title {
  margin: 22px 0 0;
  padding: 0;
  font-family: "Plus Jakarta Sans", "Segoe UI", Arial, sans-serif;
  font-size: clamp(40px, 6vw, 70px);
  line-height: 1.06;
  font-weight: 800;
  letter-spacing: -0.025em;
  color: #ffffff;
}
.cs-page .cs-grad {
  background: linear-gradient(90deg, #ff9a4d, #ff5a05, #ffc08a, #ff9a4d);
  background-size: 250% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
  animation: cs-shift 6s linear infinite;
}

.cs-page .cs-text {
  max-width: 520px;
  margin: 22px 0 0;
  padding: 0;
  font-size: 17px;
  line-height: 1.7;
  font-weight: 500;
  color: #b9c6e6;
}

.cs-page .cs-count {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  max-width: 460px;
  margin-top: 34px;
}
.cs-page .cs-box {
  padding: 16px 6px 13px;
  text-align: center;
  border-radius: 18px;
  background: linear-gradient(180deg, rgba(255,255,255,0.12), rgba(255,255,255,0.04));
  border: 1px solid rgba(255,255,255,0.16);
  box-shadow: 0 10px 28px rgba(0,0,0,0.25);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}
.cs-page .cs-num {
  display: block;
  font-size: 34px;
  line-height: 1;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  color: #ffffff;
}
.cs-page .cs-label {
  display: block;
  margin-top: 8px;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #ff9a4d;
}

.cs-page .cs-chips { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 30px; }
.cs-page .cs-chip {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 11px 18px;
  border-radius: 14px;
  background: rgba(255,255,255,0.07);
  border: 1px solid rgba(255,255,255,0.14);
  font-size: 14px;
  font-weight: 600;
  transition: transform 0.25s ease, background 0.25s ease, border-color 0.25s ease;
}
.cs-page .cs-chip:hover {
  transform: translateY(-3px);
  background: rgba(255,106,19,0.16);
  border-color: rgba(255,138,61,0.6);
}

.cs-page .cs-foot { margin: 34px 0 0; font-size: 13px; font-weight: 500; color: #8394bf; }

/* ---------- right visual ---------- */
.cs-page .cs-visual { position: relative; height: 460px; }
.cs-page .cs-window {
  position: absolute;
  inset: 36px 18px 44px;
  padding: 18px 20px;
  border-radius: 26px;
  background: linear-gradient(160deg, rgba(255,255,255,0.14), rgba(255,255,255,0.04));
  border: 1px solid rgba(255,255,255,0.2);
  box-shadow: 0 30px 60px rgba(0,0,0,0.4);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  transform: perspective(1000px) rotateY(-8deg) rotateX(3deg);
}
.cs-page .cs-bar { display: flex; align-items: center; gap: 7px; }
.cs-page .cs-bar span { width: 10px; height: 10px; border-radius: 50%; background: rgba(255,255,255,0.3); }
.cs-page .cs-bar span:first-child { background: #ff6a5a; }
.cs-page .cs-bar span:nth-child(2) { background: #ffc24a; }
.cs-page .cs-bar span:nth-child(3) { background: #35d07f; }
.cs-page .cs-bar i { flex: 1; height: 22px; margin-left: 10px; border-radius: 11px; background: rgba(255,255,255,0.1); }

.cs-page .cs-skel { margin-top: 26px; }
.cs-page .cs-line { display: block; height: 14px; border-radius: 7px; background: rgba(255,255,255,0.16); }
.cs-page .cs-line.big { width: 72%; height: 22px; background: linear-gradient(90deg, #ff9a4d, #ff5a05); }
.cs-page .cs-line.mid { width: 90%; margin-top: 14px; }
.cs-page .cs-line.sm { width: 58%; margin-top: 10px; }
.cs-page .cs-cta {
  display: block;
  width: 120px;
  height: 34px;
  margin-top: 20px;
  border-radius: 17px;
  background: linear-gradient(90deg, #ff8a3d, #ff5a05);
  box-shadow: 0 8px 18px rgba(255,106,19,0.45);
}

.cs-page .cs-mini { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-top: 26px; }
.cs-page .cs-mini div {
  height: 92px;
  padding: 12px;
  border-radius: 16px;
  background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.12);
  position: relative;
  overflow: hidden;
}
.cs-page .cs-mini div::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(110deg, transparent 30%, rgba(255,255,255,0.18) 50%, transparent 70%);
  transform: translateX(-100%);
  animation: cs-shimmer 3.2s ease-in-out infinite;
}
.cs-page .cs-mini b {
  display: flex; align-items: center; justify-content: center;
  width: 34px; height: 34px; border-radius: 10px;
  background: linear-gradient(160deg, #ff8a3d, #ff5a05);
}
.cs-page .cs-mini em { display: block; width: 70%; height: 7px; margin-top: 14px; border-radius: 4px; background: rgba(255,255,255,0.22); }

.cs-page .cs-float {
  position: absolute;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 12px 18px 12px 12px;
  border-radius: 16px;
  background: linear-gradient(135deg, #1d3f96, #0b1d52);
  border: 1px solid rgba(255,255,255,0.18);
  box-shadow: 0 16px 34px rgba(0,0,0,0.4);
  font-size: 14px;
  font-weight: 700;
  animation: cs-float 4s ease-in-out infinite;
}
.cs-page .cs-float span.ic { display: flex; align-items: center; justify-content: center; width: 34px; height: 34px; border-radius: 10px; }
.cs-page .cs-float small { display: block; font-size: 11px; font-weight: 500; color: #9db2e6; }
.cs-page .cs-float.f1 { top: 0; right: 0; }
.cs-page .cs-float.f1 .ic { background: linear-gradient(160deg, #ff8a3d, #ff5a05); }
.cs-page .cs-float.f2 { bottom: 70px; left: -14px; animation-delay: -1.3s; }
.cs-page .cs-float.f2 .ic { background: linear-gradient(160deg, #35d07f, #12a35a); }
.cs-page .cs-float.f3 { bottom: 4px; right: 34px; animation-delay: -2.6s; }
.cs-page .cs-float.f3 .ic { background: linear-gradient(160deg, #ffd24a, #ff9f0a); }

/* ---------- animations ---------- */
@keyframes cs-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
@keyframes cs-pulse { 0% { box-shadow: 0 0 0 0 rgba(255,138,61,0.7); } 100% { box-shadow: 0 0 0 12px rgba(255,138,61,0); } }
@keyframes cs-shift { to { background-position: 250% 0; } }
@keyframes cs-shimmer { 0% { transform: translateX(-100%); } 60%,100% { transform: translateX(100%); } }
@keyframes cs-orb { 0%,100% { transform: translate(0,0); } 50% { transform: translate(30px, 24px); } }

@media (prefers-reduced-motion: reduce) {
  .cs-page *, .cs-page *::before, .cs-page *::after { animation: none !important; }
}

/* ---------- responsive ---------- */
@media (max-width: 960px) {
  .cs-page .cs-wrap { grid-template-columns: 1fr; gap: 44px; text-align: center; }
  .cs-page .cs-text, .cs-page .cs-count { margin-left: auto; margin-right: auto; }
  .cs-page .cs-chips { justify-content: center; }
  .cs-page .cs-visual { max-width: 460px; width: 100%; margin: 0 auto; }
}
@media (max-width: 520px) {
  .cs-page { padding: 36px 16px; }
  .cs-page .cs-text { font-size: 15px; }
  .cs-page .cs-num { font-size: 26px; }
  .cs-page .cs-visual { height: 400px; }
  .cs-page .cs-float.f2 { left: -4px; }
}
`;

function getTimeLeft() {
  const diff = Math.max(0, LAUNCH_DATE.getTime() - Date.now());
  return {
    Days: Math.floor(diff / 86400000),
    Hours: Math.floor((diff / 3600000) % 24),
    Minutes: Math.floor((diff / 60000) % 60),
    Seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function App() {
  const [time, setTime] = useState(getTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <main className="cs-page">
      <style>{css}</style>
      <div className="cs-grid-bg" />
      <div className="cs-orb one" />
      <div className="cs-orb two" />
      <div className="cs-orb three" />

      <div className="cs-wrap">
        <div className="cs-left">
          <span className="cs-pill">
            <span className="cs-dot" />
            Launching Soon
          </span>

          <h1 className="cs-title">
            Something powerful is <span className="cs-grad">coming soon</span>
          </h1>

          <p className="cs-text">
            We’re putting the finishing touches on something new. Our website
            will be live very soon — thank you for your patience.
          </p>

          <div className="cs-count">
            {Object.entries(time).map(([label, value]) => (
              <div className="cs-box" key={label}>
                <span className="cs-num">{String(value).padStart(2, "0")}</span>
                <span className="cs-label">{label}</span>
              </div>
            ))}
          </div>

          <div className="cs-chips">
            {chips.map(({ id, icon: Icon, label }) => (
              <span className="cs-chip" key={id}>
                <Icon color="#ff9a4d" size={18} strokeWidth={2.2} />
                {label}
              </span>
            ))}
          </div>

          <p className="cs-foot">© {new Date().getFullYear()} All rights reserved.</p>
        </div>

        <div className="cs-visual" aria-hidden="true">
          <div className="cs-window">
            <div className="cs-bar">
              <span />
              <span />
              <span />
              <i />
            </div>
            <div className="cs-skel">
              <span className="cs-line big" />
              <span className="cs-line mid" />
              <span className="cs-line sm" />
              <span className="cs-cta" />
            </div>
            <div className="cs-mini">
              <div>
                <b><Globe color="#fff" size={18} /></b>
                <em />
              </div>
              <div>
                <b><Smartphone color="#fff" size={18} /></b>
                <em />
              </div>
              <div>
                <b><Sparkles color="#fff" size={18} /></b>
                <em />
              </div>
            </div>
          </div>

          <div className="cs-float f1">
            <span className="ic"><Rocket color="#fff" size={18} /></span>
            <span>Launching<small>Almost ready</small></span>
          </div>
          <div className="cs-float f2">
            <span className="ic"><ShieldCheck color="#fff" size={18} /></span>
            <span>Secure<small>Built right</small></span>
          </div>
          <div className="cs-float f3">
            <span className="ic"><Zap color="#fff" size={18} /></span>
            <span>Fast<small>High performance</small></span>
          </div>
        </div>
      </div>
    </main>
  );
}