import React from "react";
import { Rocket, Globe, Smartphone, Sparkles } from "lucide-react";

// Koi bhi URL open ho (/, /about, /abc/xyz), hamesha Coming Soon page hi dikhega.

const chips = [
  { id: "web", icon: Globe, label: "Websites" },
  { id: "apps", icon: Smartphone, label: "Mobile Apps" },
  { id: "ai", icon: Sparkles, label: "AI Solutions" },
];

const fontStack = '"Plus Jakarta Sans", "Segoe UI", Arial, sans-serif';

const styles = {
  page: {
    position: "relative",
    overflow: "hidden",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    minHeight: "100vh",
    padding: "32px 20px",
    boxSizing: "border-box",
    background: "linear-gradient(160deg, #081230 0%, #0f2557 55%, #14307a 100%)",
    fontFamily: fontStack,
    color: "#ffffff",
  },
  grid: {
    position: "absolute",
    inset: 0,
    backgroundImage:
      "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
    backgroundSize: "52px 52px",
  },
  glowOrange: {
    position: "absolute",
    top: "-160px",
    right: "-120px",
    width: "460px",
    height: "460px",
    borderRadius: "50%",
    background: "rgba(255, 106, 19, 0.38)",
    filter: "blur(110px)",
  },
  glowBlue: {
    position: "absolute",
    bottom: "-180px",
    left: "-140px",
    width: "520px",
    height: "520px",
    borderRadius: "50%",
    background: "rgba(63, 160, 255, 0.30)",
    filter: "blur(120px)",
  },
  content: {
    position: "relative",
    zIndex: 1,
    width: "100%",
    maxWidth: "760px",
    textAlign: "center",
  },
  iconWrap: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "88px",
    height: "88px",
    borderRadius: "26px",
    background: "linear-gradient(160deg, #ff8a3d 0%, #ff5a05 100%)",
    boxShadow:
      "0 0 0 10px rgba(255,106,19,0.14), 0 22px 44px rgba(255,106,19,0.45)",
    animation: "cs-float 3.4s ease-in-out infinite",
  },
  pill: {
    display: "inline-flex",
    alignItems: "center",
    gap: "10px",
    marginTop: "34px",
    padding: "9px 20px",
    borderRadius: "999px",
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.16)",
    fontSize: "13px",
    fontWeight: 700,
    letterSpacing: "0.14em",
    textTransform: "uppercase",
    color: "#ffd9bd",
  },
  dot: {
    width: "9px",
    height: "9px",
    borderRadius: "50%",
    background: "#ff8a3d",
    animation: "cs-pulse 1.8s ease-out infinite",
  },
  title: {
    margin: "22px 0 0",
    padding: 0,
    fontFamily: fontStack,
    fontSize: "clamp(38px, 7.4vw, 72px)",
    lineHeight: 1.08,
    fontWeight: 800,
    letterSpacing: "-0.02em",
    color: "#ffffff",
  },
  gradientText: {
    background: "linear-gradient(90deg, #ff9a4d 0%, #ff6a13 55%, #ffb36b 100%)",
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
    WebkitTextFillColor: "transparent",
    color: "transparent",
  },
  text: {
    maxWidth: "540px",
    margin: "22px auto 0",
    padding: 0,
    fontSize: "clamp(15px, 2.2vw, 18px)",
    lineHeight: 1.7,
    fontWeight: 500,
    color: "#b9c6e6",
  },
  chips: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "12px",
    marginTop: "38px",
  },
  chip: {
    display: "inline-flex",
    alignItems: "center",
    gap: "9px",
    padding: "12px 20px",
    borderRadius: "14px",
    background: "rgba(255,255,255,0.07)",
    border: "1px solid rgba(255,255,255,0.14)",
    backdropFilter: "blur(8px)",
    WebkitBackdropFilter: "blur(8px)",
    fontSize: "14px",
    fontWeight: 600,
    color: "#ffffff",
  },
  divider: {
    width: "64px",
    height: "3px",
    margin: "44px auto 0",
    borderRadius: "2px",
    background: "linear-gradient(90deg, rgba(255,106,19,0), #ff6a13, rgba(255,106,19,0))",
  },
  footer: {
    margin: "18px 0 0",
    fontSize: "13px",
    fontWeight: 500,
    color: "#8394bf",
  },
};

const keyframes = `
@keyframes cs-float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}
@keyframes cs-pulse {
  0% { box-shadow: 0 0 0 0 rgba(255,138,61,0.7); }
  100% { box-shadow: 0 0 0 12px rgba(255,138,61,0); }
}
`;

export default function App() {
  return (
    <main style={styles.page}>
      <style>{keyframes}</style>
      <div style={styles.grid} />
      <div style={styles.glowOrange} />
      <div style={styles.glowBlue} />

      <div style={styles.content}>
        <span style={styles.iconWrap}>
          <Rocket color="#fff" size={40} strokeWidth={2.2} />
        </span>

        <div>
          <span style={styles.pill}>
            <span style={styles.dot} />
            Launching Soon
          </span>
        </div>

        <h1 style={styles.title}>
          Something powerful
          <br />
          is <span style={styles.gradientText}>coming soon</span>
        </h1>

        <p style={styles.text}>
          We’re putting the finishing touches on something new. Our website will
          be live very soon — thank you for your patience.
        </p>

        <div style={styles.chips}>
          {chips.map(({ id, icon: Icon, label }) => (
            <span style={styles.chip} key={id}>
              <Icon color="#ff9a4d" size={18} strokeWidth={2.2} />
              {label}
            </span>
          ))}
        </div>

        <div style={styles.divider} />
        <p style={styles.footer}>
          © {new Date().getFullYear()} All rights reserved.
        </p>
      </div>
    </main>
  );
}