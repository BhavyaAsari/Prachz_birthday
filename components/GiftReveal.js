"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { Cormorant_Garamond, Jost, Caveat } from "next/font/google";
import styles from "../styles/GiftReveal.module.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});
const sans = Jost({ subsets: ["latin"], weight: ["300", "400", "500"] });
const script = Caveat({ subsets: ["latin"], weight: ["500"] });

const SCENES = ["lantern", "petals", "polaroid", "tapme", "cards", "voucher"];

// TODO: replace with your own shayari (two couplets)
const SHAYARI = [
  ["Miles may stretch the map between us,", "but my heart still finds its way to you."],
  ["Happy birthday to my morning light,", "you make even the far-away nights feel right."],
];

// TODO: put your two pictures in /public/images as polaroid1.jpg and polaroid2.jpg, and write your own small notes
const PHOTOS = [
  { src: "/images/polaroid1.jpg", alt: "Us together", caption: "us ♥", msg: "Every picture of us is my favourite. Keep this one close." },
  { src: "/images/polaroid2.jpg", alt: "Us together again", caption: "still us ♥", msg: "Look how happy you make me. I'd choose this moment again and again." },
];

// the third polaroid: the "tap me" one. Put polaroid3.jpg in /public/images
const TAPME_PHOTO = { src: "/images/polaroid3.jpg", alt: "Us, the last one", caption: "tap me ♥" };

// TODO: write your own message in Hinglish, one line per entry (the last line stays as is)
const FINAL_MESSAGE = [
  
  "In every lifetime, beneath skies of blue, ",
  "Through every distance, in all that we do",
  "I'll always choose you, forever and ever.",
];

// light orange-pink colours for the heart storm
const STORM_COLORS = ["#fdba74", "#fb923c", "#fda4af", "#fb7185", "#fcd5b5", "#f9a8d4"];

const rand = (a, b) => Math.random() * (b - a) + a;

const sceneAnim = {
  initial: { opacity: 0, y: 20, filter: "blur(6px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  exit: { opacity: 0, y: -16, filter: "blur(6px)" },
  transition: { duration: 0.6 },
};

/* ---------- helpers ---------- */

function useReady(ms) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setReady(true), ms);
    return () => clearTimeout(t);
  }, [ms]);
  return ready;
}

function NextButton({ show, onClick, children }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          className={styles.button}
          onClick={onClick}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
        >
          {children}
        </motion.button>
      )}
    </AnimatePresence>
  );
}

const HEART_PATH =
  "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z";
const HEART_COLORS = ["#f9a8d4", "#f472b6", "#d8b4fe", "#fda4af", "#e9d5ff"];

function FloatingHearts({ count = 14 }) {
  const hearts = useMemo(
    () =>
      Array.from({ length: count }, (_, id) => ({
        id,
        left: `${rand(3, 95)}%`,
        size: rand(12, 26),
        dur: rand(5, 9),
        delay: rand(0, 6),
        color: HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)],
      })),
    [count]
  );

  return (
    <div className={styles.hearts} aria-hidden="true">
      {hearts.map((h) => (
        <svg
          key={h.id}
          className={styles.heart}
          viewBox="0 0 24 24"
          style={{
            left: h.left,
            width: h.size,
            height: h.size,
            "--dur": `${h.dur}s`,
            "--delay": `${h.delay}s`,
          }}
        >
          <path d={HEART_PATH} fill={h.color} />
        </svg>
      ))}
    </div>
  );
}

/* ---------- SVG: lantern + star ---------- */

function Lantern({ className }) {
  return (
    <svg className={className} viewBox="0 0 100 150" aria-hidden="true">
      <defs>
        <radialGradient id="lnGlow" cx="0.5" cy="0.5" r="0.65">
          <stop offset="0" stopColor="#fff3b0" />
          <stop offset="0.55" stopColor="#ffb347" />
          <stop offset="1" stopColor="#e8662a" />
        </radialGradient>
      </defs>
      <rect x="30" y="16" width="40" height="9" rx="3" fill="#7a3b1d" />
      <path d="M30 25 C8 52 8 90 30 112 H70 C92 90 92 52 70 25 Z" fill="url(#lnGlow)" />
      <path d="M50 25 V112 M38 25 C25 60 25 80 38 112 M62 25 C75 60 75 80 62 112" fill="none" stroke="rgba(120,50,10,0.45)" strokeWidth="1.5" />
      <rect x="30" y="111" width="40" height="8" rx="3" fill="#7a3b1d" />
      <path d="M50 119 V138" stroke="#7a3b1d" strokeWidth="2" />
      <ellipse cx="50" cy="141" rx="5" ry="7" fill="#f472b6" />
      <text x="50" y="82" textAnchor="middle" fontSize="24" fill="rgba(122,59,29,0.7)">♥</text>
    </svg>
  );
}

function WishStar() {
  return (
    <svg className={styles.starSvg} viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <linearGradient id="starGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff8c4" />
          <stop offset="1" stopColor="#ffc857" />
        </linearGradient>
      </defs>
      <path d="M50 4 L62 37 L97 38 L69 59 L79 93 L50 73 L21 93 L31 59 L3 38 L38 37 Z" fill="url(#starGrad)" />
    </svg>
  );
}

const MINIS = [
  { left: "5%", size: 30, dur: 9, delay: 1 },
  { left: "20%", size: 22, dur: 11, delay: 3 },
  { left: "76%", size: 26, dur: 10, delay: 2 },
  { left: "90%", size: 20, dur: 12, delay: 5 },
];

/* ---------- SVG: falling petals ---------- */

const PETAL_PATH = "M12 1 C19 8 19 18 12 25 C5 18 5 8 12 1 Z";

function PetalShower({ count = 30 }) {
  const [petals, setPetals] = useState([]);

  // generated after mount, so there's no hydration mismatch
  useEffect(() => {
    setPetals(
      Array.from({ length: count }, (_, id) => ({
        id,
        left: `${rand(0, 100)}%`,
        size: rand(14, 30),
        fall: rand(8, 15),
        flutter: rand(2.2, 4.5),
        delay: rand(0, 9),
        drift: `${rand(-120, 120)}px`,
        fill: ["petalA", "petalB", "petalC"][Math.floor(Math.random() * 3)],
      }))
    );
  }, [count]);

  return (
    <div className={styles.petals} aria-hidden="true">
      {/* gradients, defined once and shared by every petal */}
      <svg width="0" height="0" style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="petalA" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fbcfe8" />
            <stop offset="1" stopColor="#ec4899" />
          </linearGradient>
          <linearGradient id="petalB" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f5d0fe" />
            <stop offset="1" stopColor="#a855f7" />
          </linearGradient>
          <linearGradient id="petalC" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffe4ee" />
            <stop offset="1" stopColor="#f472b6" />
          </linearGradient>
        </defs>
      </svg>

      {petals.map((p) => (
        <span
          key={p.id}
          className={styles.petal}
          style={{
            left: p.left,
            width: p.size,
            height: p.size * 1.3,
            "--fall": `${p.fall}s`,
            "--flutter": `${p.flutter}s`,
            "--delay": `${p.delay}s`,
            "--drift": p.drift,
          }}
        >
          <svg viewBox="0 0 24 26" className={styles.petalSvg}>
            <path d={PETAL_PATH} fill={`url(#${p.fill})`} />
          </svg>
        </span>
      ))}
    </div>
  );
}

/* ---------- SVG: voucher ---------- */

function Ticket() {
  return (
    <svg className={styles.ticket} viewBox="0 0 360 180" role="img" aria-label="Voucher: one video call movie night">
      <defs>
        <linearGradient id="tkGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff0b8" />
          <stop offset="0.5" stopColor="#f6c85f" />
          <stop offset="1" stopColor="#d9902f" />
        </linearGradient>
        <mask id="tkMask">
          <rect width="360" height="180" fill="#fff" />
          <circle cx="268" cy="0" r="12" fill="#000" />
          <circle cx="268" cy="180" r="12" fill="#000" />
        </mask>
      </defs>

      <g mask="url(#tkMask)">
        <rect width="360" height="180" rx="16" fill="url(#tkGold)" />
        <rect x="9" y="9" width="342" height="162" rx="10" fill="none" stroke="rgba(110,60,0,0.35)" strokeWidth="1.2" strokeDasharray="4 4" />
        <line x1="268" y1="16" x2="268" y2="164" stroke="rgba(110,60,0,0.45)" strokeWidth="1.5" strokeDasharray="3 6" />
      </g>

      {/* popcorn */}
      <g transform="translate(24 36)">
        <circle cx="14" cy="32" r="9" fill="#fff7e0" stroke="#f0d9a0" />
        <circle cx="26" cy="26" r="10" fill="#fff7e0" stroke="#f0d9a0" />
        <circle cx="38" cy="30" r="9" fill="#fff7e0" stroke="#f0d9a0" />
        <circle cx="46" cy="35" r="7" fill="#fff7e0" stroke="#f0d9a0" />
        <circle cx="22" cy="37" r="8" fill="#fff7e0" stroke="#f0d9a0" />
        <circle cx="34" cy="37" r="8" fill="#fff7e0" stroke="#f0d9a0" />
        <path d="M8 40 L48 40 L42 92 L14 92 Z" fill="#8b32d6" />
        <path d="M20 42 L22.4 90 M36 42 L33.6 90" stroke="#fff" strokeWidth="6" />
      </g>

      {/* text */}
      <text x="100" y="50" fontSize="10" letterSpacing="3" fill="#7a4a10">ADMIT TWO</text>
      <text x="100" y="86" fontSize="26" fontWeight="600" fill="#4a2a05">One Video-Call</text>
      <text x="100" y="115" fontSize="26" fontStyle="italic" fontWeight="500" fill="#4a2a05">Movie Night</text>
      <text x="100" y="144" fontSize="11" fill="#7a4a10">Valid anywhere there&apos;s wifi ✦</text>

      {/* stub */}
      <circle cx="314" cy="86" r="20" fill="#4a2a05" />
      <path d="M308 76 L308 96 L324 86 Z" fill="#f6c85f" />
      <text x="314" y="132" textAnchor="middle" fontSize="11" letterSpacing="2" fill="#7a4a10">No. 001</text>
    </svg>
  );
}

/* ---------- scenes ---------- */

function LanternScene({ onNext }) {
  const ready = useReady(4200);

  return (
    <>
      <p className={styles.eyebrow}>A WISH FOR YOU</p>
      <h2 className={`${styles.title} ${serif.className}`}>
        Happy Birthday,
        <span> Prachi</span>
      </h2>

      <div className={styles.sky}>
        {MINIS.map((m, i) => (
          <motion.div
            key={i}
            className={styles.mini}
            style={{ left: m.left, width: m.size }}
            initial={{ y: 0, opacity: 0 }}
            animate={{ y: -320, opacity: [0, 0.9, 0.9, 0] }}
            transition={{ duration: m.dur, delay: m.delay, repeat: Infinity, ease: "linear" }}
          >
            <Lantern className={styles.lanternSvg} />
          </motion.div>
        ))}

        <motion.div
          className={styles.lanternMain}
          initial={{ y: 260, opacity: 0, scale: 0.7 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 2.8, ease: "easeOut" }}
        >
          <div className={styles.sway}>
            <Lantern className={styles.lanternSvg} />
          </div>
        </motion.div>

        <motion.div
          className={styles.starWrap}
          initial={{ opacity: 0, scale: 0, rotate: -90 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: 2.4, duration: 1, ease: "backOut" }}
        >
          <WishStar />
        </motion.div>
      </div>

      <motion.p
        className={`${styles.caption} ${script.className}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.8, duration: 1 }}
      >
        I sent a lantern and a star up with your name on them.
      </motion.p>

      <div className={styles.actions}>
        <NextButton show={ready} onClick={onNext}>And there&apos;s more →</NextButton>
      </div>
    </>
  );
}

function PetalsScene({ onNext }) {
  const ready = useReady(4500);

  return (
    <>
      <PetalShower count={30} />

      <p className={styles.eyebrow}>FOR YOU</p>
      <h2 className={`${styles.title} ${serif.className}`}>
        If I could, I&apos;d fill
        <span> your whole day with petals.</span>
      </h2>

      <motion.div
        className={styles.petalHeart}
        initial={{ opacity: 0, scale: 0.4 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.2, duration: 1.4, ease: "backOut" }}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <defs>
            <linearGradient id="phGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#f9a8d4" />
              <stop offset="1" stopColor="#a855f7" />
            </linearGradient>
          </defs>
          <path d={HEART_PATH} fill="url(#phGrad)" />
        </svg>
      </motion.div>

      <motion.p
        className={`${styles.caption} ${script.className}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1.2 }}
      >
        Soft, a little bit of magic, and always falling for you.
      </motion.p>

      <div className={styles.actions}>
        <NextButton show={ready} onClick={onNext}>Something for your heart →</NextButton>
      </div>
    </>
  );
}

function Polaroid({ photo, onFlip }) {
  const [flipped, setFlipped] = useState(false);
  const flip = () => setFlipped((f) => !f);

  useEffect(() => {
    if (flipped) onFlip();
  }, [flipped, onFlip]);

  return (
    <div className={styles.polaWrap}>
      <motion.div
        className={styles.polaroid}
        role="button"
        tabIndex={0}
        aria-label="Tap the polaroid to see what's on the back"
        onClick={flip}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && flip()}
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1, rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.9 }}
        style={{ transformStyle: "preserve-3d" }}
        whileHover={flipped ? {} : { scale: 1.03 }}
      >
        <div className={`${styles.polaFace} ${styles.polaFront}`}>
          <span className={styles.polaTape} aria-hidden="true" />
          <div className={styles.polaPhoto}>
            <img src={photo.src} alt={photo.alt} />
          </div>
          <p className={`${styles.polaCaption} ${script.className}`}>{photo.caption}</p>
          <p className={styles.polaTap}>TAP TO FLIP</p>
        </div>

        <div className={`${styles.polaFace} ${styles.polaBack}`}>
          <p className={`${styles.polaMsg} ${script.className}`}>{photo.msg}</p>
          <p className={`${styles.polaSign} ${script.className}`}>— Bhavya ❤️</p>
        </div>
      </motion.div>
    </div>
  );
}

function PolaroidScene({ onNext }) {
  const [i, setI] = useState(0);
  const [seen, setSeen] = useState(false);
  const [ready, setReady] = useState(false);
  const last = i === PHOTOS.length - 1;

  useEffect(() => {
    if (!seen) return;
    const t = setTimeout(() => setReady(true), 2200);
    return () => clearTimeout(t);
  }, [seen]);

  const handleFlip = useCallback(() => setSeen(true), []);

  const advance = () => {
    if (last) return onNext();
    setSeen(false);
    setReady(false);
    setI((n) => n + 1);
  };

  return (
    <>
      <FloatingHearts count={10} />
      <p className={styles.eyebrow}>A MOMENT WE KEPT</p>
      <h2 className={`${styles.title} ${serif.className}`}>
        Just us,
        <span> frozen in time.</span>
      </h2>

      <AnimatePresence mode="wait">
        <motion.div key={i} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }}>
          <Polaroid photo={PHOTOS[i]} onFlip={handleFlip} />
        </motion.div>
      </AnimatePresence>

      <div className={styles.actions}>
        <NextButton show={ready} onClick={advance}>
          {last ? "One more thing →" : "Next photo →"}
        </NextButton>
      </div>
    </>
  );
}

function TapMeScene({ onNext }) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [burst, setBurst] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => setReady(true), 1800 + FINAL_MESSAGE.length * 800);
    return () => clearTimeout(t);
  }, [open]);

  const openCard = () => {
    if (open) return;
    setOpen(true);
    if (reduce) return;
    // created on tap (not during render), so there's no hydration mismatch
    setBurst(
      Array.from({ length: 34 }, (_, id) => {
        const angle = rand(0, Math.PI * 2);
        const dist = rand(90, 230);
        return {
          id,
          x: Math.cos(angle) * dist,
          y: Math.sin(angle) * dist - rand(20, 90),
          size: rand(10, 24),
          rot: rand(-60, 60),
          dur: rand(1.4, 2.6),
          delay: rand(0, 0.35),
          color: STORM_COLORS[Math.floor(Math.random() * STORM_COLORS.length)],
        };
      })
    );
  };

  return (
    <>
      <FloatingHearts count={12} />
      <p className={styles.eyebrow}>THE LAST ONE</p>

      <div className={`${styles.polaWrap} ${styles.polaWrapBig}`}>
        <motion.div
          className={styles.polaroid}
          role="button"
          tabIndex={0}
          aria-label="Tap to open the last message"
          onClick={openCard}
          onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && openCard()}
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1, rotateY: open ? 180 : 0 }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
          style={{ transformStyle: "preserve-3d" }}
          whileHover={open ? {} : { scale: 1.03 }}
        >
          {/* front: the third polaroid */}
          <div className={`${styles.polaFace} ${styles.polaFront} ${open ? "" : styles.polaPulse}`}>
            <span className={styles.polaTape} aria-hidden="true" />
            <div className={styles.polaPhoto}>
              <img src={TAPME_PHOTO.src} alt={TAPME_PHOTO.alt} />
            </div>
            <p className={`${styles.polaCaption} ${script.className}`}>{TAPME_PHOTO.caption}</p>
            <p className={styles.polaTap}>TAP TO OPEN</p>
          </div>

          {/* back: the final message */}
          <div className={`${styles.polaFace} ${styles.polaBack}`}>
            {FINAL_MESSAGE.map((line, li) => {
              const isLast = li === FINAL_MESSAGE.length - 1;
              return (
                <motion.p
                  key={li}
                  className={`${isLast ? styles.finalLast : styles.finalLine} ${script.className}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={open ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                  transition={{ delay: 0.9 + li * 0.8, duration: 0.8 }}
                >
                  {line}
                </motion.p>
              );
            })}
            <motion.p
              className={`${styles.polaSign} ${script.className}`}
              initial={{ opacity: 0 }}
              animate={open ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: 0.9 + FINAL_MESSAGE.length * 0.8, duration: 0.8 }}
            >
              — Bhavya ❤️
            </motion.p>
          </div>
        </motion.div>

        {/* little heart storm */}
        <div className={styles.burst} aria-hidden="true">
          {burst.map((h) => (
            <motion.svg
              key={h.id}
              className={styles.burstHeart}
              viewBox="0 0 24 24"
              style={{ width: h.size, height: h.size, marginLeft: -h.size / 2, marginTop: -h.size / 2 }}
              initial={{ x: 0, y: 0, opacity: 0, scale: 0.3, rotate: 0 }}
              animate={{ x: h.x, y: h.y, opacity: [0, 1, 1, 0], scale: [0.3, 1.1, 1, 0.6], rotate: h.rot }}
              transition={{ duration: h.dur, delay: h.delay, ease: "easeOut" }}
            >
              <path d={HEART_PATH} fill={h.color} />
            </motion.svg>
          ))}
        </div>
      </div>

      <div className={styles.actions}>
        <NextButton show={ready} onClick={onNext}>One more surprise →</NextButton>
      </div>
    </>
  );
}

function CardsScene({ onNext }) {
  const [flipped, setFlipped] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!flipped) return;
    const t = setTimeout(() => setReady(true), 3500);
    return () => clearTimeout(t);
  }, [flipped]);

  const open = () => setFlipped(true);

  return (
    <>
      <FloatingHearts count={16} />
      <p className={styles.eyebrow}>FROM MY HEART</p>
      <h2 className={`${styles.title} ${serif.className}`}>
        A few words,
        <span> just for you.</span>
      </h2>

      <div className={styles.stack}>
        <div className={`${styles.deco} ${styles.decoL}`} />
        <div className={`${styles.deco} ${styles.decoR}`} />

        <motion.div
          className={styles.card}
          role="button"
          tabIndex={0}
          aria-label="Open the card"
          onClick={open}
          onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && open()}
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1, rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.9 }}
          style={{ transformStyle: "preserve-3d" }}
          whileHover={flipped ? {} : { scale: 1.03 }}
        >
          {/* front */}
          <div className={`${styles.face} ${styles.front}`}>
            <svg viewBox="0 0 24 24" className={styles.bigHeart} aria-hidden="true">
              <defs>
                <linearGradient id="cardHeart" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#f9a8d4" />
                  <stop offset="1" stopColor="#a855f7" />
                </linearGradient>
              </defs>
              <path d={HEART_PATH} fill="url(#cardHeart)" />
            </svg>
            <p className={`${styles.frontName} ${script.className}`}>For Prachi</p>
            <p className={styles.tapText}>TAP TO OPEN</p>
          </div>

          {/* back: the shayari */}
          <div className={`${styles.face} ${styles.back}`}>
            <p className={`${styles.backLabel} ${script.className}`}>a little verse, just for you</p>
            <div className={styles.shayari}>
              {SHAYARI.map((couplet, ci) => (
                <div key={ci} className={styles.couplet}>
                  {couplet.map((line, li) => (
                    <motion.p
                      key={li}
                      className={script.className}
                      initial={{ opacity: 0, y: 8 }}
                      animate={flipped ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                      transition={{ delay: 0.7 + (ci * 2 + li) * 0.45, duration: 0.7 }}
                    >
                      {line}
                    </motion.p>
                  ))}
                </div>
              ))}
            </div>
            <p className={`${styles.backSign} ${script.className}`}>— Bhavya ❤️</p>
          </div>
        </motion.div>
      </div>

      <div className={styles.actions}>
        <NextButton show={ready} onClick={onNext}>One more surprise →</NextButton>
      </div>
    </>
  );
}

function VoucherScene() {
  const [redeemed, setRedeemed] = useState(false);

  return (
    <>
      <p className={styles.eyebrow}>A PROMISE, SEALED</p>
      <h2 className={`${styles.title} ${serif.className}`}>
        A date,
        <span> already booked.</span>
      </h2>

      <motion.div
        className={`${styles.ticketWrap} ${serif.className}`}
        initial={{ y: -80, opacity: 0, rotate: -6 }}
        animate={{ y: 0, opacity: 1, rotate: -2 }}
        transition={{ type: "spring", stiffness: 70, damping: 11, delay: 0.2 }}
      >
        <Ticket />

        <AnimatePresence>
          {redeemed && (
            <div className={styles.stampBox}>
              <motion.div
                className={`${styles.stamp} ${sans.className}`}
                initial={{ scale: 2.4, opacity: 0, rotate: -30 }}
                animate={{ scale: 1, opacity: 1, rotate: -12 }}
                transition={{ type: "spring", stiffness: 220, damping: 14 }}
              >
                Redeemed ✓
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </motion.div>

      <div className={styles.actions}>
        {!redeemed ? (
          <button className={styles.button} onClick={() => setRedeemed(true)}>
            Redeem ticket 🎟️
          </button>
        ) : (
          <motion.div
            className={styles.finale}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <p className={`${styles.caption} ${script.className}`}>
              Movie, snacks and date: your choice. I&apos;ll be there on screen.
            </p>
            <Link href="/letter" className={styles.button}>
              One last thing for you... <span>→</span>
            </Link>
          </motion.div>
        )}
      </div>
    </>
  );
}

/* ---------- main ---------- */

export default function GiftReveal() {
  const [index, setIndex] = useState(0);
  const next = () => setIndex((i) => Math.min(i + 1, SCENES.length - 1));
  const name = SCENES[index];

  return (
    <div className={`${styles.wrap} ${sans.className}`}>
      <AnimatePresence mode="wait">
        <motion.div key={name} className={styles.scene} {...sceneAnim}>
          {name === "lantern" && <LanternScene onNext={next} />}
          {name === "petals" && <PetalsScene onNext={next} />}
          {name === "polaroid" && <PolaroidScene onNext={next} />}
          {name === "tapme" && <TapMeScene onNext={next} />}
          {name === "cards" && <CardsScene onNext={next} />}
          {name === "voucher" && <VoucherScene />}
        </motion.div>
      </AnimatePresence>

      <div className={styles.dots} aria-hidden="true">
        {SCENES.map((s, i) => (
          <span key={s} className={i === index ? styles.dotOn : styles.dot} />
        ))}
      </div>
    </div>
  );
}