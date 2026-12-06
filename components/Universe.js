"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Cormorant_Garamond, Jost, Caveat } from "next/font/google";
import styles from "../styles/Universe.module.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});
const sans = Jost({ subsets: ["latin"], weight: ["300", "400", "500"] });
const script = Caveat({ subsets: ["latin"], weight: ["500"] });

/* ---------- your words: edit everything in this block ---------- */

const INTRO_TEXT =
  "You have seen our past, celebrated your present... but there's something I haven't shown you yet.";

// x / y are positions on the star map (0-100 wide, 0-120 tall).
// Add  photo: "/images/yourpic.jpg"  to any memory to show a picture in it.
const MEMORIES = [
  { id: "beginning", x: 24, y: 20, title: "The Beginning", text: "The day we met in college. I didn't know it yet, but my whole story was about to change." },
  { id: "friendship", x: 74, y: 32, title: "The Friendship", text: "Four years of knowing each other, and every year I found one more reason to be grateful for you." },
  { id: "chapter", x: 28, y: 54, title: "The First Chapter", text: "The day our friendship quietly became love. Best plot twist of my life." },
  { id: "distance", x: 72, y: 76, title: "The Distance", text: "You flew all the way to the USA, and I learned that love can cross oceans without losing a single word." },
  { id: "future", x: 38, y: 98, title: "The Future", text: "Everything we still want to see, eat, laugh about and do together. I can't wait." },
];
const LOCKED = { x: 80, y: 108 };

const UNWRITTEN_TEXT =
  "I could fill this universe with all the memories we've made. But my favourite part is that we haven't made all of them yet.";

const PLANETS = [
  { id: "birthday", emoji: "🎂", name: "Our next birthday together", promise: "I promise to be right next to you, with the biggest cake and the worst singing.", x: 28, y: 20, size: 84, c1: "#fdba74", c2: "#fb7185", glow: "rgba(251,113,133,0.6)", dur: 5, delay: 0 },
  { id: "drive", emoji: "🚗", name: "Our next long drive", promise: "Windows down, your playlist on, and no destination. Just us.", x: 74, y: 32, size: 70, c1: "#d8b4fe", c2: "#7c3aed", glow: "rgba(168,85,247,0.6)", dur: 6, delay: 0.8 },
  { id: "movie", emoji: "🎬", name: "A movie without a screen between us", promise: "Same couch, same blanket, and I'll let you pick the movie. Maybe.", x: 30, y: 52, size: 74, c1: "#fda4af", c2: "#be185d", glow: "rgba(244,114,182,0.6)", dur: 5.5, delay: 1.4 },
  { id: "city", emoji: "🌆", name: "Exploring a new city together", promise: "We'll get lost on purpose and find our favourite place by accident.", x: 72, y: 68, size: 82, c1: "#a5f3fc", c2: "#6366f1", glow: "rgba(129,140,248,0.6)", dur: 6.5, delay: 0.4 },
  { id: "days", emoji: "☀️", name: "All the ordinary days", promise: "Honestly, these are the ones I want most. Every boring, beautiful day with you.", x: 42, y: 86, size: 90, c1: "#fde68a", c2: "#f97316", glow: "rgba(251,146,60,0.6)", dur: 5.2, delay: 1.1 },
];

const FINAL_QUOTE = "Distance is just a little space between the places where our hearts belong.";
const SECRET_TEXT = "Psst... I miss you every single day. Whenever you look up at the stars, remember I'm looking at the same sky.";

/* ---------- helpers ---------- */

const rand = (a, b) => Math.random() * (b - a) + a;

const STAR_PATH = "M50 4 L62 37 L97 38 L69 59 L79 93 L50 73 L21 93 L31 59 L3 38 L38 37 Z";
const HEART_PATH =
  "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z";
// five points that sit exactly on the heart outline: the five stars become the heart
const HEART_POINTS = [[2, 8.5], [7.5, 3], [16.5, 3], [22, 8.5], [12, 21.35]];
const BURST_COLORS = ["#fff3b0", "#fdba74", "#fda4af", "#f9a8d4", "#d8b4fe"];

function useDelay(ms) {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setDone(true), ms);
    return () => clearTimeout(t);
  }, [ms]);
  return done;
}

function Starfield({ count = 70 }) {
  const [stars, setStars] = useState([]);

  // generated after mount, so there's no hydration mismatch
  useEffect(() => {
    setStars(
      Array.from({ length: count }, (_, id) => ({
        id,
        left: `${rand(0, 100)}%`,
        top: `${rand(0, 100)}%`,
        size: rand(1, 2.6),
        dur: rand(2.5, 6),
        delay: rand(0, 5),
      }))
    );
  }, [count]);

  return (
    <div className={styles.starfield} aria-hidden="true">
      {stars.map((s) => (
        <span
          key={s.id}
          className={styles.bgStar}
          style={{ left: s.left, top: s.top, width: s.size, height: s.size, "--dur": `${s.dur}s`, "--delay": `${s.delay}s` }}
        />
      ))}
    </div>
  );
}

/* ---------- 1. intro ---------- */

function IntroStage({ onNext }) {
  const ready = useDelay(6500);

  return (
    <>
      <motion.svg
        className={styles.tinyStar}
        viewBox="0 0 100 100"
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
      >
        <path d={STAR_PATH} fill="#fff3b0" />
      </motion.svg>

      <motion.p
        className={`${styles.introText} ${serif.className}`}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.4, duration: 2 }}
      >
        {INTRO_TEXT}
      </motion.p>

      <div className={styles.actions}>
        {ready && (
          <motion.button
            className={styles.btn}
            onClick={onNext}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Show me →
          </motion.button>
        )}
      </div>
    </>
  );
}

/* ---------- 2. the star map ---------- */

function MapStage({ onNext }) {
  const [visited, setVisited] = useState([]);
  const [openId, setOpenId] = useState(null);
  const [hint, setHint] = useState(false);

  const all = visited.length === MEMORIES.length;
  const open = MEMORIES.find((m) => m.id === openId);

  const pick = (id) => {
    setOpenId(id);
    setVisited((v) => (v.includes(id) ? v : [...v, id]));
  };

  const tapLocked = () => {
    if (all) return onNext();
    setHint(true);
    setTimeout(() => setHint(false), 2600);
  };

  const last = MEMORIES[MEMORIES.length - 1];

  return (
    <>
      <p className={styles.eyebrow}>OUR UNIVERSE</p>
      <h2 className={`${styles.title} ${serif.className}`}>
        Five stars,
        <span> one story.</span>
      </h2>

      <div className={styles.map}>
        <svg className={styles.lines} viewBox="0 0 100 120" aria-hidden="true">
          <defs>
            <linearGradient id="uvGold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#fff8c4" />
              <stop offset="1" stopColor="#ffc857" />
            </linearGradient>
            <linearGradient id="uvPink" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#fdba74" />
              <stop offset="1" stopColor="#fb7185" />
            </linearGradient>
          </defs>

          {MEMORIES.slice(1).map((m, i) => {
            const prev = MEMORIES[i];
            if (!(visited.includes(m.id) && visited.includes(prev.id))) return null;
            return (
              <motion.line
                key={m.id}
                x1={prev.x}
                y1={prev.y}
                x2={m.x}
                y2={m.y}
                stroke="rgba(255,225,150,0.75)"
                strokeWidth="0.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9 }}
              />
            );
          })}

          {all && (
            <motion.line
              x1={last.x}
              y1={last.y}
              x2={LOCKED.x}
              y2={LOCKED.y}
              stroke="rgba(253,186,116,0.8)"
              strokeWidth="0.5"
              strokeDasharray="1.5 1.5"
              strokeLinecap="round"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
            />
          )}
        </svg>

        {MEMORIES.map((m) => {
          const seen = visited.includes(m.id);
          return (
            <button
              key={m.id}
              className={styles.starBtn}
              style={{ left: `${m.x}%`, top: `${m.y / 1.2}%` }}
              onClick={() => pick(m.id)}
              aria-label={`Open star: ${m.title}`}
            >
              <svg viewBox="0 0 100 100" className={`${styles.starIcon} ${seen ? styles.starOn : styles.starOff}`} aria-hidden="true">
                <path d={STAR_PATH} fill={seen ? "url(#uvGold)" : "#b9a3dc"} />
              </svg>
              <span className={styles.starLabel}>{m.title}</span>
            </button>
          );
        })}

        <button
          className={`${styles.starBtn} ${all ? styles.unlocked : styles.locked}`}
          style={{ left: `${LOCKED.x}%`, top: `${LOCKED.y / 1.2}%` }}
          onClick={tapLocked}
          aria-label={all ? "Open the last star" : "The last star is locked"}
        >
          <svg viewBox="0 0 100 100" className={`${styles.starIcon} ${all ? styles.starOn : ""}`} aria-hidden="true">
            <path d={STAR_PATH} fill={all ? "url(#uvPink)" : "#5b4a7a"} />
          </svg>
          <span className={styles.starLabel}>{all ? "Not yet written" : "🔒 Locked"}</span>
        </button>
      </div>

      <p className={styles.hint}>
        {hint
          ? "Open the other five stars first ✦"
          : all
          ? "The last star is waiting for you..."
          : `${visited.length} of ${MEMORIES.length} stars discovered`}
      </p>

      <AnimatePresence>
        {open && (
          <motion.div
            className={styles.backdrop}
            onClick={() => setOpenId(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className={styles.memory}
              role="dialog"
              aria-label={open.title}
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.85, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, ease: "backOut" }}
            >
              {open.photo && <img className={styles.memoryPhoto} src={open.photo} alt={open.title} />}
              <h3 className={`${styles.memoryTitle} ${serif.className}`}>{open.title}</h3>
              <p className={`${styles.memoryText} ${script.className}`}>{open.text}</p>
              <button className={styles.btnSmall} onClick={() => setOpenId(null)}>Close</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ---------- 3. not yet written ---------- */

function UnwrittenStage({ onNext }) {
  const ready = useDelay(5500);

  return (
    <>
      <motion.svg
        className={styles.tinyStar}
        viewBox="0 0 100 100"
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.4 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5 }}
      >
        <defs>
          <linearGradient id="uvPink2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fdba74" />
            <stop offset="1" stopColor="#fb7185" />
          </linearGradient>
        </defs>
        <path d={STAR_PATH} fill="url(#uvPink2)" />
      </motion.svg>

      <motion.p
        className={`${styles.introText} ${serif.className}`}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 2 }}
      >
        {UNWRITTEN_TEXT}
      </motion.p>

      <div className={styles.actions}>
        {ready && (
          <motion.button className={styles.btn} onClick={onNext} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
            Show me what&apos;s next →
          </motion.button>
        )}
      </div>
    </>
  );
}

/* ---------- 4. our future, still unwritten ---------- */

function PlanetsStage({ onNext }) {
  const [seen, setSeen] = useState([]);
  const [activeId, setActiveId] = useState(null);

  const active = PLANETS.find((p) => p.id === activeId);
  const all = seen.length === PLANETS.length;

  const pick = (id) => {
    setActiveId(id);
    setSeen((s) => (s.includes(id) ? s : [...s, id]));
  };

  return (
    <>
      <p className={styles.eyebrow}>OUR FUTURE</p>
      <h2 className={`${styles.title} ${serif.className}`}>
        Still unwritten,
        <span> but already promised.</span>
      </h2>

      <div className={styles.space}>
        {PLANETS.map((p) => (
          <button
            key={p.id}
            className={`${styles.planet} ${seen.includes(p.id) ? styles.planetDone : ""}`}
            style={{
              left: `${p.x}%`,
              top: `${p.y / 1.05}%`,
              width: p.size,
              height: p.size,
              fontSize: p.size * 0.42,
              "--c1": p.c1,
              "--c2": p.c2,
              "--glow": p.glow,
              "--dur": `${p.dur}s`,
              "--delay": `${p.delay}s`,
            }}
            onClick={() => pick(p.id)}
            aria-label={p.name}
          >
            <span aria-hidden="true">{p.emoji}</span>
          </button>
        ))}
      </div>

      <div className={styles.promise}>
        <AnimatePresence mode="wait">
          {active ? (
            <motion.div key={active.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
              <p className={styles.promiseName}>{active.name}</p>
              <p className={`${styles.promiseText} ${script.className}`}>{active.promise}</p>
            </motion.div>
          ) : (
            <motion.p key="hint" className={styles.hint} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              Tap a planet to open a promise
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <div className={styles.actions}>
        {all && (
          <motion.button className={styles.btn} onClick={onNext} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
            Zoom out →
          </motion.button>
        )}
      </div>
    </>
  );
}

/* ---------- 5. the finale ---------- */

function FinaleStage() {
  const [taps, setTaps] = useState(0);
  const [bursts, setBursts] = useState([]);
  const idRef = useRef(0);
  const showReplay = useDelay(9000);

  // the unexpected surprise: tap the heart for a burst of light, three taps reveal a secret
  const tap = () => {
    setTaps((t) => t + 1);
    const base = idRef.current;
    idRef.current += 16;
    const items = Array.from({ length: 16 }, (_, k) => {
      const angle = rand(0, Math.PI * 2);
      const dist = rand(70, 170);
      return {
        id: base + k,
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist,
        size: rand(8, 18),
        dur: rand(1.2, 2.2),
        color: BURST_COLORS[Math.floor(Math.random() * BURST_COLORS.length)],
      };
    });
    setBursts((b) => [...b, ...items]);
    setTimeout(() => setBursts((b) => b.filter((x) => x.id < base || x.id >= base + 16)), 2800);
  };

  return (
    <motion.div
      className={styles.finale}
      initial={{ scale: 3, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 2.4, ease: "easeOut" }}
    >
      <div className={styles.heartWrap}>
        <button className={styles.heartBtn} onClick={tap} aria-label="Tap the heart">
          <svg viewBox="-2 -2 28 28" className={styles.bigHeart}>
            <defs>
              <linearGradient id="uvHeartStroke" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#fdba74" />
                <stop offset="1" stopColor="#f472b6" />
              </linearGradient>
            </defs>
            <motion.path
              d={HEART_PATH}
              fill="rgba(244,114,182,0.14)"
              stroke="url(#uvHeartStroke)"
              strokeWidth="0.4"
              strokeLinejoin="round"
              initial={{ pathLength: 0, fillOpacity: 0 }}
              animate={{ pathLength: 1, fillOpacity: 1 }}
              transition={{ pathLength: { delay: 1.8, duration: 2.4 }, fillOpacity: { delay: 3.6, duration: 1.5 } }}
            />
            {HEART_POINTS.map(([cx, cy], i) => (
              <motion.circle
                key={i}
                cx={cx}
                cy={cy}
                r="0.6"
                fill="#fff3b0"
                style={{ transformBox: "fill-box", transformOrigin: "center", filter: "drop-shadow(0 0 0.6px #fff3b0)" }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.4 + i * 0.3, duration: 0.6, ease: "backOut" }}
              />
            ))}
          </svg>
        </button>

        <div className={styles.burst} aria-hidden="true">
          {bursts.map((b) => (
            <motion.svg
              key={b.id}
              className={styles.burstItem}
              viewBox="0 0 24 24"
              style={{ width: b.size, height: b.size, marginLeft: -b.size / 2, marginTop: -b.size / 2 }}
              initial={{ x: 0, y: 0, opacity: 0, scale: 0.3 }}
              animate={{ x: b.x, y: b.y, opacity: [0, 1, 1, 0], scale: [0.3, 1.1, 1, 0.5] }}
              transition={{ duration: b.dur, ease: "easeOut" }}
            >
              <path d={HEART_PATH} fill={b.color} />
            </motion.svg>
          ))}
        </div>
      </div>

      <motion.h2 className={`${styles.finalOne} ${serif.className}`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 3.4, duration: 1.2 }}>
        One universe.
      </motion.h2>
      <motion.h2 className={`${styles.finalTwo} ${serif.className}`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 4.2, duration: 1.2 }}>
        Two hearts.
      </motion.h2>
      <motion.p className={`${styles.finalThree} ${serif.className}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 5, duration: 1.2 }}>
        An unfinished story.
      </motion.p>

      <motion.p className={`${styles.happy} ${serif.className}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 5.9, duration: 1.4 }}>
        Happy Birthday, Prachi ❤️
      </motion.p>
      <motion.p className={`${styles.quote} ${script.className}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 6.8, duration: 1.4 }}>
        {FINAL_QUOTE}
      </motion.p>
      <motion.p className={styles.caps} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 7.8, duration: 1.4 }}>
        THE BEST CHAPTERS ARE STILL AHEAD
      </motion.p>

      <div className={styles.finalActions}>
        {taps >= 3 ? (
          <motion.p className={`${styles.secret} ${script.className}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2 }}>
            {SECRET_TEXT}
          </motion.p>
        ) : (
          <motion.p className={styles.tapHint} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 8.6, duration: 1 }}>
            TAP THE HEART
          </motion.p>
        )}

        {showReplay && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <Link href="/" className={styles.btnSmall}>Replay our surprise</Link>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

/* ---------- main ---------- */

export default function Universe() {
  const [stage, setStage] = useState("intro");

  return (
    <main className={`${styles.universe} ${sans.className}`}>
      <Starfield />

      <AnimatePresence mode="wait">
        <motion.div
          key={stage}
          className={styles.stage}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          {stage === "intro" && <IntroStage onNext={() => setStage("map")} />}
          {stage === "map" && <MapStage onNext={() => setStage("unwritten")} />}
          {stage === "unwritten" && <UnwrittenStage onNext={() => setStage("planets")} />}
          {stage === "planets" && <PlanetsStage onNext={() => setStage("finale")} />}
          {stage === "finale" && <FinaleStage />}
        </motion.div>
      </AnimatePresence>
    </main>
  );
}