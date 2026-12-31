"use client";
import { useEffect, useState } from "react";

/**
 * Happy New Year 2027 popup — shows ONCE per visitor (localStorage),
 * auto-expires after 10 Jan 2027 (IST). Lightweight CSS confetti,
 * no library. C2 white/blue branding, reduced-motion respected.
 */
const STORAGE_KEY = "moneycal-newyear-2027-seen";
// End of 10 Jan 2027 IST = 2027-01-10T18:29:59Z
const EXPIRY_UTC = Date.UTC(2027, 0, 10, 18, 29, 59);

const CONFETTI = [
  { left: "6%", delay: "0s", color: "#2563eb", size: 8 },
  { left: "14%", delay: "0.4s", color: "#f59e0b", size: 6 },
  { left: "22%", delay: "0.2s", color: "#16a34a", size: 7 },
  { left: "31%", delay: "0.7s", color: "#db2777", size: 6 },
  { left: "40%", delay: "0.1s", color: "#2563eb", size: 9 },
  { left: "48%", delay: "0.5s", color: "#f59e0b", size: 6 },
  { left: "56%", delay: "0.3s", color: "#16a34a", size: 8 },
  { left: "64%", delay: "0.8s", color: "#7c3aed", size: 6 },
  { left: "72%", delay: "0.15s", color: "#db2777", size: 7 },
  { left: "80%", delay: "0.6s", color: "#2563eb", size: 6 },
  { left: "88%", delay: "0.35s", color: "#f59e0b", size: 8 },
  { left: "94%", delay: "0.9s", color: "#16a34a", size: 6 },
];

export default function NewYearPopup() {
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (Date.now() > EXPIRY_UTC) return;
    try {
      if (window.localStorage.getItem(STORAGE_KEY)) return;
    } catch {
      return;
    }
    const showTimer = window.setTimeout(() => setVisible(true), 900);
    return () => window.clearTimeout(showTimer);
  }, []);

  useEffect(() => {
    if (!visible) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, "1");
    } catch {}
    const dismissTimer = window.setTimeout(() => close(), 8000);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(dismissTimer);
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  const close = () => {
    setLeaving(true);
    window.setTimeout(() => setVisible(false), 350);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="Happy New Year 2027 — MoneyCal ki taraf se naye saal ki shubhkamnayein"
      onClick={close}
      className="mc-ny-overlay"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
        background: "rgba(15, 23, 42, 0.45)",
        opacity: leaving ? 0 : 1,
        transition: "opacity 0.35s ease",
      }}
    >
      <style>{`
        @keyframes mcNyPop {
          0% { transform: scale(0.7) translateY(30px); opacity: 0; }
          60% { transform: scale(1.04) translateY(-4px); opacity: 1; }
          100% { transform: scale(1) translateY(0); opacity: 1; }
        }
        @keyframes mcNyFall {
          0% { transform: translateY(-10px) rotate(0deg); opacity: 1; }
          100% { transform: translateY(320px) rotate(540deg); opacity: 0; }
        }
        @keyframes mcNyShine {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes mcNyFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        .mc-ny-card { animation: mcNyPop 0.55s cubic-bezier(0.22, 1.4, 0.36, 1) both; }
        .mc-ny-confetti { animation: mcNyFall 2.6s ease-in forwards; }
        .mc-ny-year {
          background: linear-gradient(90deg, #1d4ed8, #f59e0b, #16a34a, #1d4ed8);
          background-size: 300% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: mcNyShine 3s ease infinite;
        }
        .mc-ny-emoji { display: inline-block; animation: mcNyFloat 1.6s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .mc-ny-card, .mc-ny-confetti, .mc-ny-year, .mc-ny-emoji { animation: none !important; }
        }
      `}</style>
      <div
        className="mc-ny-card"
        onClick={(e) => e.stopPropagation()}
        style={{
          position: "relative",
          overflow: "hidden",
          width: "100%",
          maxWidth: "380px",
          borderRadius: "24px",
          background: "linear-gradient(160deg, #ffffff 0%, #eff6ff 55%, #dbeafe 100%)",
          border: "2px solid #bfdbfe",
          boxShadow: "0 24px 60px rgba(29, 78, 216, 0.35)",
          padding: "34px 24px 26px",
          textAlign: "center",
        }}
      >
        {CONFETTI.map((c, i) => (
          <span
            key={i}
            aria-hidden="true"
            className="mc-ny-confetti"
            style={{
              position: "absolute",
              top: "-12px",
              left: c.left,
              width: c.size,
              height: c.size * 1.6,
              borderRadius: "2px",
              background: c.color,
              animationDelay: c.delay,
              pointerEvents: "none",
            }}
          />
        ))}
        <button
          type="button"
          onClick={close}
          aria-label="Popup band karein"
          style={{
            position: "absolute",
            top: "10px",
            right: "12px",
            width: "32px",
            height: "32px",
            borderRadius: "9999px",
            border: "1px solid #bfdbfe",
            background: "#ffffff",
            color: "#1d4ed8",
            fontSize: "16px",
            lineHeight: 1,
            cursor: "pointer",
          }}
        >
          ✕
        </button>
        <div aria-hidden="true" style={{ fontSize: "42px", lineHeight: 1.1 }}>
          <span className="mc-ny-emoji">🎉</span>{" "}
          <span className="mc-ny-emoji" style={{ animationDelay: "0.3s" }}>✨</span>{" "}
          <span className="mc-ny-emoji" style={{ animationDelay: "0.6s" }}>🎆</span>
        </div>
        <p
          style={{
            margin: "10px 0 0",
            fontSize: "13px",
            fontWeight: 700,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#2563eb",
          }}
        >
          MoneyCal ki taraf se
        </p>
        <h2
          style={{
            margin: "6px 0 0",
            fontSize: "30px",
            fontWeight: 800,
            lineHeight: 1.15,
            color: "#0f172a",
          }}
        >
          Happy New Year
          <br />
          <span className="mc-ny-year" style={{ fontSize: "52px" }}>2027</span>
        </h2>
        <p style={{ margin: "10px 0 0", fontSize: "16px", color: "#334155", lineHeight: 1.55 }}>
          नए साल की हार्दिक शुभकामनाएं! 🙏
          <br />
          2027 me aapki bachat, salary aur sapne — teeno badhein.
          Roz ke gold rate, DA update aur sarkari khabar MoneyCal par milti rahegi.
        </p>
        <button
          type="button"
          onClick={close}
          style={{
            marginTop: "18px",
            width: "100%",
            padding: "12px 16px",
            borderRadius: "14px",
            border: "none",
            background: "linear-gradient(90deg, #1d4ed8, #2563eb)",
            color: "#ffffff",
            fontSize: "16px",
            fontWeight: 700,
            cursor: "pointer",
            boxShadow: "0 8px 20px rgba(37, 99, 235, 0.35)",
          }}
        >
          Dhanyavaad! 2027 shuru karein 🚀
        </button>
      </div>
    </div>
  );
}
