"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useAnimation } from "framer-motion";
import Link from "next/link";
import { Cormorant_Garamond, Jost, Caveat } from "next/font/google";
import styles from "../styles/WelcomeScreen.module.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});
const sans = Jost({ subsets: ["latin"], weight: ["300", "400", "500"] });
const script = Caveat({ subsets: ["latin"], weight: ["500"] });

// TODO: a small hint she can open if she forgets the password (or set to "" to hide the hint button)
const HINT = "It's something only the two of us know...";

const HEART_PATH =
  "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z";

const rand = (a, b) => Math.random() * (b - a) + a;

// staggered fade-up (opacity + movement only, so it stays smooth on phones)
const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, delay, ease: "easeOut" },
});

/* ---------- background (decoration only, no content) ---------- */

function Sparkles({ count = 22 }) {
  const [items, setItems] = useState([]);

  // generated after mount, so there's no hydration mismatch
  useEffect(() => {
    setItems(
      Array.from({ length: count }, (_, id) => ({
        id,
        left: `${rand(2, 98)}%`,
        top: `${rand(2, 98)}%`,
        size: rand(2, 5),
        dur: rand(2.5, 5),
        delay: rand(0, 4),
      }))
    );
  }, [count]);

  return (
    <div className={styles.sparkles} aria-hidden="true">
      <span className={styles.aurora1} />
      <span className={styles.aurora2} />
      <span className={styles.shooting} />
      {items.map((s) => (
        <span
          key={s.id}
          className={styles.sparkle}
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            "--dur": `${s.dur}s`,
            "--delay": `${s.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

/* ---------- the lock screen ---------- */

function LockScreen({ onUnlocked }) {
  const controls = useAnimation();
  const inputRef = useRef(null);
  const [value, setValue] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [opening, setOpening] = useState(false);
  const [hintOpen, setHintOpen] = useState(false);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    if (!value.trim() || loading || opening) return;
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/unlock", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: value }),
      });

      if (res.ok) {
        setOpening(true);
        setTimeout(onUnlocked, 1600);
        return;
      }

      setError(
        res.status === 401
          ? "That's not it, try again ❤️"
          : "The lock isn't set up yet. Ask Bhavya!"
      );
      controls.start({ x: [0, -12, 12, -8, 8, 0], transition: { duration: 0.5 } });
    } catch {
      setError("Couldn't reach the server. Check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      className={styles.lockCard}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.8 }}
    >
      <motion.div animate={controls} className={styles.lockInner}>
        <svg viewBox="0 0 48 56" className={`${styles.lockIcon} ${opening ? styles.lockOpen : ""}`} aria-hidden="true">
          <defs>
            <linearGradient id="lkGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#f9a8d4" />
              <stop offset="1" stopColor="#a855f7" />
            </linearGradient>
          </defs>
          <path className={styles.shackle} d="M14 25 V16 a10 10 0 0 1 20 0 V25" fill="none" stroke="url(#lkGrad)" strokeWidth="4" strokeLinecap="round" />
          <rect x="8" y="24" width="32" height="26" rx="7" fill="url(#lkGrad)" />
          <circle cx="24" cy="35" r="3.4" fill="#2a0f45" />
          <rect x="22.6" y="35" width="2.8" height="8" rx="1.4" fill="#2a0f45" />
        </svg>

        <h1 className={`${styles.lockTitle} ${serif.className}`}>
          {opening ? "Welcome, beautiful ❤️" : "This surprise is locked"}
        </h1>
        <p className={styles.lockSub}>
          {opening ? "Opening your surprise..." : "Enter the secret word to open it"}
        </p>

        <form className={styles.form} onSubmit={submit} autoComplete="off">
          <div className={styles.field}>
            <input
              ref={inputRef}
              className={styles.input}
              type={show ? "text" : "password"}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Secret word"
              aria-label="Secret word"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              disabled={opening}
            />
            <button
              type="button"
              className={styles.eye}
              onClick={() => setShow((s) => !s)}
              aria-label={show ? "Hide the word" : "Show the word"}
            >
              {show ? "🙈" : "👁️"}
            </button>
          </div>

          <p className={styles.error} role="alert">{error}</p>

          <button className={styles.button} type="submit" disabled={!value.trim() || loading || opening}>
            <span className={styles.buttonText}>{loading ? "Checking..." : "Unlock"}</span>
            <span className={styles.arrow}>→</span>
          </button>
        </form>

        {HINT && !opening && (
          <>
            <button type="button" className={styles.hintBtn} onClick={() => setHintOpen((h) => !h)}>
              {hintOpen ? "Hide hint" : "Need a hint?"}
            </button>
            {hintOpen && <p className={`${styles.hint} ${script.className}`}>{HINT}</p>}
          </>
        )}
      </motion.div>
    </motion.div>
  );
}

/* ---------- the welcome (only mounted after unlocking) ---------- */

function Letters({ text, delay }) {
  return (
    <span aria-hidden="true">
      {[...text].map((c, i) => (
        <motion.span
          key={i}
          className={styles.char}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: delay + i * 0.05, duration: 0.7, ease: "easeOut" }}
        >
          {c === " " ? "\u00A0" : c}
        </motion.span>
      ))}
    </span>
  );
}

function WelcomeContent() {
  return (
    <motion.div className={styles.welcome} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
      {/* glowing beating heart */}
      <motion.div
        className={styles.heartWrap}
        initial={{ opacity: 0, scale: 0.3 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: "backOut" }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className={styles.heart}>
          <defs>
            <linearGradient id="wsHeart" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#f9a8d4" />
              <stop offset="1" stopColor="#a855f7" />
            </linearGradient>
          </defs>
          <path d={HEART_PATH} fill="url(#wsHeart)" />
        </svg>
      </motion.div>

      <motion.p className={styles.subtitle} {...rise(0.4)}>
        <i /> A LITTLE SOMETHING FOR SOMEONE SPECIAL <i />
      </motion.p>

      <h1 className={`${styles.heading} ${serif.className}`} aria-label="Happy Birthday, Beautiful">
        <Letters text="Happy Birthday," delay={0.8} />
        <motion.span className={styles.name} aria-hidden="true" {...rise(1.9)}>
          Beautiful
        </motion.span>
      </h1>

      <motion.p className={`${styles.description} ${script.className}`} {...rise(2.6)}>
        Even miles apart, you deserve a universe full of love, happiness and magic.
      </motion.p>

      <motion.div {...rise(3.2)}>
        <Link href="/our-story" className={styles.button}>
          <span className={styles.buttonText}>Enter Your Surprise</span>
          <span className={styles.arrow}>→</span>
        </Link>
      </motion.div>

      <motion.p className={`${styles.sign} ${script.className}`} {...rise(3.8)}>
        — Bhavya ❤️
      </motion.p>
    </motion.div>
  );
}

/* ---------- main ---------- */

export default function Welcome() {
  // "checking" shows nothing at all, so no content flashes before the lock
  const [status, setStatus] = useState("checking");

  useEffect(() => {
    let alive = true;
    fetch("/api/unlock", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => alive && setStatus(d.unlocked ? "unlocked" : "locked"))
      .catch(() => alive && setStatus("locked"));
    return () => {
      alive = false;
    };
  }, []);

  return (
    <section className={`${styles.content} ${sans.className}`}>
      <Sparkles />

      <AnimatePresence mode="wait">
        {status === "locked" && <LockScreen key="lock" onUnlocked={() => setStatus("unlocked")} />}
        {status === "unlocked" && <WelcomeContent key="welcome" />}
      </AnimatePresence>
    </section>
  );
}