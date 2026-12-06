"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Cormorant_Garamond, Jost, Caveat } from "next/font/google";
import styles from "../styles/BirthdaySurprise.module.css";
import GiftReveal from "./GiftReveal";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});
const sans = Jost({ subsets: ["latin"], weight: ["300", "400", "500"] });
const script = Caveat({ subsets: ["latin"], weight: ["500"] });

const COLORS = ["#f9a8d4", "#d8b4fe", "#fde68a", "#a5b4fc", "#fff", "#fda4af"];
const rand = (a, b) => Math.random() * (b - a) + a;

// created only after a click, so no hydration mismatch
const makeConfetti = () =>
  Array.from({ length: 70 }, (_, id) => ({
    id,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    w: rand(6, 11),
    h: rand(8, 16),
    dx: rand(-170, 170),
    rise: rand(150, 320),
    fall: rand(120, 380),
    rot: rand(-720, 720),
    dur: rand(1.8, 3),
  }));

const fade = {
  initial: { opacity: 0, y: 24, filter: "blur(6px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  exit: { opacity: 0, y: -20, filter: "blur(6px)" },
  transition: { duration: 0.7 },
};

/* ================= CAKE SVG ================= */

const CANDLES = [95, 128, 160, 192, 225];
const TOP_DRIPS = [[86, 16], [114, 26], [142, 14], [178, 30], [208, 18], [236, 24]];
const BOTTOM_DRIPS = [[48, 18], [82, 28], [118, 16], [160, 32], [202, 20], [240, 26], [272, 16]];
const SPRINKLES = [
  [52, 178, 20, "#fde68a"], [96, 200, -30, "#a5b4fc"], [140, 188, 45, "#fff"],
  [190, 206, 10, "#fde68a"], [232, 184, -20, "#d8b4fe"], [262, 202, 35, "#fff"],
  [112, 170, -50, "#fff"], [214, 172, 25, "#a5b4fc"],
];

function CakeSvg({ blown }) {
  return (
    <svg className={styles.cakeSvg} viewBox="0 0 320 260" role="img" aria-label="Birthday cake">
      <defs>
        <linearGradient id="plateGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#efe0ff" />
          <stop offset="1" stopColor="#a78bcf" />
        </linearGradient>
        <linearGradient id="pinkDeep" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f9a8d4" />
          <stop offset="1" stopColor="#e86fae" />
        </linearGradient>
        <linearGradient id="pinkLight" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbcfe8" />
          <stop offset="1" stopColor="#f08fc0" />
        </linearGradient>
        <radialGradient id="flameGrad" cx="0.5" cy="0.75" r="0.6">
          <stop offset="0" stopColor="#fff6c8" />
          <stop offset="0.5" stopColor="#ffc857" />
          <stop offset="1" stopColor="#ff8a3d" />
        </radialGradient>
        <pattern id="stripes" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="8" height="4" fill="#fff" />
          <rect y="4" width="8" height="4" fill="#a78bfa" />
        </pattern>
        <filter id="flameGlow" x="-150%" y="-100%" width="400%" height="300%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="smokeBlur">
          <feGaussianBlur stdDeviation="2.5" />
        </filter>
      </defs>

      {/* plate */}
      <ellipse cx="160" cy="240" rx="152" ry="11" fill="url(#plateGrad)" />

      {/* bottom tier */}
      <rect x="30" y="140" width="260" height="94" rx="12" fill="url(#pinkDeep)" />
      <rect x="30" y="140" width="260" height="16" rx="8" fill="#fff7fb" />
      {BOTTOM_DRIPS.map(([x, len]) => (
        <rect key={x} x={x - 6} y="148" width="12" height={len} rx="6" fill="#fff7fb" />
      ))}
      <text x="160" y="214" textAnchor="middle" fontSize="26" fill="rgba(255,255,255,0.85)">♥</text>
      {SPRINKLES.map(([x, y, r, c], i) => (
        <rect key={i} x={x} y={y} width="8" height="3" rx="1.5" fill={c} transform={`rotate(${r} ${x} ${y})`} />
      ))}

      {/* top tier */}
      <rect x="70" y="84" width="180" height="58" rx="10" fill="url(#pinkLight)" />
      <rect x="70" y="84" width="180" height="14" rx="7" fill="#fff7fb" />
      {TOP_DRIPS.map(([x, len]) => (
        <rect key={x} x={x - 6} y="90" width="12" height={len} rx="6" fill="#fff7fb" />
      ))}

      {/* candles, flames, smoke */}
      {CANDLES.map((x, i) => (
        <g key={x}>
          <rect x={x - 4} y="52" width="8" height="36" rx="2" fill="url(#stripes)" />

          <g transform={`translate(${x} 52)`}>
            <path
              className={`${styles.flame} ${blown ? styles.flameOut : ""}`}
              style={{ animationDelay: `${i * 0.13}s` }}
              d="M0 -26 C8 -15 8 -4 0 0 C-8 -4 -8 -15 0 -26Z"
              fill="url(#flameGrad)"
              filter="url(#flameGlow)"
            />
          </g>

          {blown && (
            <circle
              className={styles.smoke}
              cx={x}
              cy="40"
              r="5"
              fill="rgba(255,255,255,0.55)"
              filter="url(#smokeBlur)"
              style={{ animationDelay: `${i * 0.12}s` }}
            />
          )}
        </g>
      ))}
    </svg>
  );
}

/* ================= PAGE ================= */

export default function BirthdaySurprise() {
  // cake -> out -> gift -> message
  const [stage, setStage] = useState("cake");
  const [opened, setOpened] = useState(false);
  const [confetti, setConfetti] = useState([]);

  const blown = stage !== "cake";

  // after the candles go out, bring in the gift
  useEffect(() => {
    if (stage !== "out") return;
    const t = setTimeout(() => setStage("gift"), 2800);
    return () => clearTimeout(t);
  }, [stage]);

  // after the gift opens, reveal the message
  useEffect(() => {
    if (!opened) return;
    const t = setTimeout(() => setStage("message"), 1500);
    return () => clearTimeout(t);
  }, [opened]);

  const openGift = () => {
    if (opened) return;
    setOpened(true);
    setConfetti(makeConfetti());
  };

  return (
    <section className={`${styles.container} ${sans.className}`}>
      <AnimatePresence mode="wait">
        {/* ---------- 1 & 2: cake ---------- */}
        {(stage === "cake" || stage === "out") && (
          <motion.div key="cake" className={styles.stage} {...fade}>
            <p className={styles.eyebrow}>MAKE IT COUNT</p>

            <h1 className={`${styles.title} ${serif.className}`}>
              {blown ? "Your wish is on its way" : "Make a wish,"}
              <span>{blown ? " ✨" : " birthday girl."}</span>
            </h1>

            <div className={styles.cakeWrap}>
              <div className={`${styles.glow} ${blown ? styles.glowOff : ""}`} />
              <CakeSvg blown={blown} />
            </div>

            {!blown ? (
              <>
                <p className={styles.sub}>
                  Close your eyes, think of something you really want,
                  and blow out the candles.
                </p>
                <button className={styles.button} onClick={() => setStage("out")}>
                  Blow the candles 💨
                </button>
              </>
            ) : (
              <p className={`${styles.wishNote} ${script.className}`}>
                Whatever you wished for, I&apos;m wishing it too.
              </p>
            )}
          </motion.div>
        )}

        {/* ---------- 3: gift ---------- */}
        {stage === "gift" && (
          <motion.div key="gift" className={styles.stage} {...fade}>
            <p className={styles.eyebrow}>THE CANDLES ARE OUT</p>

            <h1 className={`${styles.title} ${serif.className}`}>
              Something is waiting
              <span> just for you.</span>
            </h1>

            <div className={styles.giftArea}>
              <div className={`${styles.rays} ${opened ? styles.raysOn : ""}`} />

              <button
                className={`${styles.gift} ${opened ? styles.giftOpened : ""}`}
                onClick={openGift}
                aria-label="Open your gift"
              >
                <span className={styles.giftGlow} />
                <span className={styles.giftBody}>
                  <span className={styles.ribbonV} />
                </span>
                <span className={`${styles.lid} ${opened ? styles.lidOpen : ""}`}>
                  <span className={styles.ribbonV} />
                  <span className={styles.bow} />
                </span>
              </button>
            </div>

            <p className={`${styles.tapHint} ${script.className}`}>
              {opened ? "Surprise! 🎉" : "tap the gift to open it"}
            </p>
          </motion.div>
        )}

        {/* ---------- 4: message ---------- */}
        {stage === "message" && (
  <motion.div key="message" className={styles.stage} {...fade}>
    <GiftReveal />
  </motion.div>
)}
      </AnimatePresence>

      {/* confetti burst */}
      <div className={styles.confetti} aria-hidden="true">
        {confetti.map((c) => (
          <motion.span
            key={c.id}
            className={styles.piece}
            style={{ background: c.color, width: c.w, height: c.h }}
            initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
            animate={{
              x: c.dx,
              rotate: c.rot,
              y: [0, -c.rise, c.fall],
              opacity: [1, 1, 0],
            }}
            transition={{
              duration: c.dur,
              ease: "easeOut",
              y: { times: [0, 0.35, 1], ease: "easeOut" },
              opacity: { times: [0, 0.7, 1] },
            }}
          />
        ))}
      </div>
    </section>
  );
}