"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Caveat } from "next/font/google";
import styles from "../styles/MemoryGallery.module.css";

const handwriting = Caveat({ subsets: ["latin"], weight: ["500"] });

const tilts = [-4, 3, -2, 4, -3, 2];

export default function MemoryGallery({ memories = [] }) {
  const [current, setCurrent] = useState(null); // index of open photo

  const close = useCallback(() => setCurrent(null), []);

  const next = useCallback(
    () => setCurrent((i) => (i === null ? i : (i + 1) % memories.length)),
    [memories.length]
  );

  const prev = useCallback(
    () =>
      setCurrent((i) =>
        i === null ? i : (i - 1 + memories.length) % memories.length
      ),
    [memories.length]
  );

  // keyboard controls + lock page scroll while lightbox is open
  useEffect(() => {
    if (current === null) return;

    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };

    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [current, close, next, prev]);

  const selected = current !== null ? memories[current] : null;

  return (
    <section className={styles.container}>
      <div className={styles.header}>
        <p className={styles.eyebrow}>A COLLECTION OF US</p>

        <h1>
          Little Moments,
          <span> Forever Memories.</span>
        </h1>

        <p className={styles.intro}>
          Every photo here has a story. Tap any of them to hear it.
        </p>
      </div>

      <div className={styles.gallery}>
        {memories.map((memory, index) => (
          <motion.button
            type="button"
            key={memory.id}
            className={styles.polaroid}
            initial={{ opacity: 0, y: 50, rotate: 0 }}
            whileInView={{
              opacity: 1,
              y: 0,
              rotate: tilts[index % tilts.length],
            }}
            whileHover={{ scale: 1.06, rotate: 0, y: -8, zIndex: 5 }}
            whileTap={{ scale: 0.97 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: (index % 3) * 0.1 }}
            onClick={() => setCurrent(index)}
          >
            <span className={styles.tape} aria-hidden="true" />

            <span className={styles.photo}>
              <img src={memory.image} alt={memory.caption} loading="lazy" />
            </span>

            {/* outside .photo so overflow:hidden doesn't clip it */}
            {memory.mood && <span className={styles.mood}>{memory.mood}</span>}

            <span className={`${styles.caption} ${handwriting.className}`}>
              {memory.caption}
            </span>

            {memory.date && <span className={styles.date}>{memory.date}</span>}
          </motion.button>
        ))}
      </div>

      <div className={styles.footer}>
        <p>And these are only a few of my favourite moments...</p>

        <Link href="/birthday-surprise" className={styles.button}>
          There&apos;s More for You <span>→</span>
        </Link>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className={styles.lightbox}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <button
              className={styles.close}
              onClick={close}
              aria-label="Close photo"
            >
              ×
            </button>

            <button
              className={`${styles.nav} ${styles.navPrev}`}
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Previous photo"
            >
              ‹
            </button>

            <button
              className={`${styles.nav} ${styles.navNext}`}
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Next photo"
            >
              ›
            </button>

            <motion.div
              key={selected.id}
              className={styles.expanded}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              drag="x"
              dragSnapToOrigin
              dragElastic={0.4}
              onDragEnd={(_, info) => {
                if (info.offset.x < -80) next();
                else if (info.offset.x > 80) prev();
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selected.image}
                alt={selected.caption}
                draggable={false}
              />

              <p className={`${styles.expCaption} ${handwriting.className}`}>
                {selected.caption}
              </p>

              {(selected.date || selected.place) && (
                <div className={styles.meta}>
                  {selected.date && <span>📅 {selected.date}</span>}
                  {selected.place && <span>📍 {selected.place}</span>}
                </div>
              )}

              {selected.note && <p className={styles.note}>{selected.note}</p>}

              {selected.thought && (
                <p className={`${styles.thought} ${handwriting.className}`}>
                  &ldquo;{selected.thought}&rdquo;
                </p>
              )}

              <span className={styles.count}>
                {current + 1} / {memories.length}
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

<Link href="/birthday-surprise" className={styles.button}>
  There's More for You <span>→</span>
</Link>